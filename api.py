from flask import Flask, request, send_file, jsonify
from dotenv import load_dotenv
from pathlib import Path
from io import BytesIO
from collections import Counter
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
 
app = Flask(__name__)

def formatar_data(valor):
    if not valor:
        return ""
    data_str = str(valor).split("T")[0]
    partes = data_str.split("-")
    if len(partes) == 3:
        return f"{partes[2]}/{partes[1]}/{partes[0]}"
    return data_str
 
@app.post('/graficos')
def gerarGrafico():
    dados = request.get_json(silent=True) or {}
    fig, axs = plt.subplots(3, 2, figsize=(10,9))
    alunosMatriculados = dados.get('alunosMatriculados', [])

    ano_filtro = dados.get("ano")

    if ano_filtro:
        alunosMatriculados = [
            aluno for aluno in alunosMatriculados
            if str(aluno["dataMatricula"])[:4] == ano_filtro
        ]

    if not alunosMatriculados:
        for ax in axs.flat:
            ax.text(0.5, 0.5, "Cadastre alunos!", ha="center", va="center")
            ax.set_axis_off()
    else:
        total_alunos = len(alunosMatriculados)
        axs[0,0].text(0.5, 0.55, str(total_alunos), fontsize=42, fontweight="bold", ha="center", va="center", color="#186e01")
        axs[0,0].text(0.5, 0.3, "Alunos cadastrados", fontsize=12, ha="center", va="center")
        axs[0,0].set_title("Total de Alunos", fontsize=14, fontweight="bold")
        axs[0,0].axis("off")



        genero = [g["genero"] for g in alunosMatriculados]
        quantidade = Counter(genero)
        axs[0,1].pie(quantidade.values(), labels=quantidade.keys(), autopct="%1.1f%%", startangle=90)
        axs[0,1].set_title("Distribuição de alunos por gênero", fontsize=14, fontweight="bold")



        alunos_por_projeto = {}
        for aluno in alunosMatriculados:
            projeto = aluno["projeto"]
            if projeto not in alunos_por_projeto:
                alunos_por_projeto[projeto] = 0
            alunos_por_projeto[projeto] += 1
            axs[1,0].bar(alunos_por_projeto.keys(), alunos_por_projeto.values(), color= "#345678")
            axs[1,0].set_ylim(0,500)
            axs[1,0].set_title("Alunos por Projeto", fontsize=14, fontweight="bold")
            axs[1,0].set_ylabel("Quantidade de alunos")
            axs[1,0].tick_params(axis="x")
            axs[1,0].set_yticks(range(0, 501, 100))
            

        #RESOLVER#
        matriculas_por_mes = {}
        for alunos in alunosMatriculados:
            data = alunos["dataMatricula"]
            mes = data[:7]
            if mes not in matriculas_por_mes:
                matriculas_por_mes[mes] = 1
            else:
                matriculas_por_mes[mes] += 1
        meses = sorted(matriculas_por_mes.keys())
        quantidade_matriculas = [matriculas_por_mes[mes] for mes in meses]
        axs[1,1].plot(meses, quantidade_matriculas, marker="o", color="#186e01", linewidth=1.5)
        axs[1,1].set_title("Evolução de matrículas por mês", fontsize=12, fontweight="bold")
        axs[1,1].set_xlabel("Mês")
        axs[1,1].set_ylabel("Quantidade de matrículas")
        axs[1,1].grid(True, alpha=0.2)

        if len(meses) <= 12:
            intervalo = 1
        else:
            intervalo = 3

        axs[1,1].set_xticks(range(0, len(meses), intervalo))
        axs[1,1].set_xticklabels(
            [meses[i] for i in range(0, len(meses), intervalo)],
            rotation=65,
            ha="right"
        )
        axs[1,1].set_yticks(range(0, max(quantidade_matriculas) + 5, 5))
        #RESOLVER#



        turno = [t["turno"] for t in alunosMatriculados]
        quantidade = Counter(turno)
        axs[2,0].pie(quantidade.values(), labels=quantidade.keys(), autopct="%1.1f%%", startangle=90, colors=["#345678", "#E9B949", "#E58A45", ])
        axs[2,0].set_title("Distribuicao de alunos por turno", fontsize=14, fontweight="bold")



        bairros = [a["enderecoBairro"] for a in alunosMatriculados]
        quantidade = Counter(bairros)
        axs[2,1].bar(quantidade.keys(), quantidade.values())
        axs[2,1].set_title("Alunos por Bairro", fontsize=14, fontweight="bold")
        axs[2,1].set_ylabel("Quantidade de Alunos")
        axs[2,1].tick_params(axis="x", rotation=45)
        for label in axs[2,1].get_xticklabels():
            label.set_ha("right")

#________________finalll____________#
 
    fig.tight_layout()
    buffer = BytesIO()
    fig.savefig(buffer, format='png', dpi=150)
    plt.close(fig)
    buffer.seek(0)
    return send_file(buffer, mimetype='image/png', as_attachment = False,  download_name='graficos.png')


@app.post("/pdf")
def gerar_pdf():
    dados = request.get_json(silent=True) or {}
    alunos = dados.get("alunos", [])
    buffer = BytesIO()
    documento = SimpleDocTemplate(
        buffer,
        pagesize=landscape(A4),
        rightMargin=28,
        leftMargin=28,
        topMargin=28,
        bottomMargin=28
    )
    estilos = getSampleStyleSheet()
    elementos = [
        Paragraph("Relatório - UPI de Itajubá", estilos["title"]),
        Spacer(1, 18)
    ]
    tabela_dados = [
        [
            "ID",
            "Data Matrícula",
            "Nome",
            "Gênero",
            "Nascimento",
            "Bairro",
            "Telefone",
            "E-mail",
            "Projeto",
            "Turno",
            "Responsável",
            "Telefone Responsável"
        ]
    ]
    for item in alunos:
        tabela_dados.append([
            str(item.get("id", "")),
            formatar_data(item.get("dataMatricula", "")),
            str(item.get("nome", "")),
            str(item.get("genero", "")),
            formatar_data(item.get("dataNascimento", "")),
            str(item.get("enderecoBairro", "")),
            str(item.get("telefone", "")),
            str(item.get("email", "")),
            str(item.get("projeto", "")),
            str(item.get("turno", "")),
            str(item.get("nomeResponsavel", "")),
            str(item.get("telefoneResponsavel", ""))
        ])
    if not alunos:
        tabela_dados.append([
            "-", "Nenhum registro encontrado", "-", "-", "-",
            "-", "-", "-", "-", "-", "-", "-"
        ])
    tabela = Table(tabela_dados, repeatRows=1)
    tabela.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#186e01")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#186e01")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [
            colors.white, colors.HexColor("#E8EEF5")
        ]),
        ("PADDING", (0, 0), (-1, -1), 7),
        ("FONTSIZE", (0, 0), (-1, -1), 7),
    ]))
    elementos.append(tabela)
    documento.build(elementos)
    buffer.seek(0)
    return send_file(
        buffer,
        mimetype="application/pdf",
        as_attachment=True,
        download_name="relatorio_UPI.pdf"
    )



if __name__ == '__main__':
    app.run(
        host='0.0.0.0',
        port=int(os.environ.get('PORT', 5001)),
        debug=False
    )