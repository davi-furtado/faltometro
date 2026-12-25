const formulario = document.querySelector('#formulario')
const faltadasInput = document.querySelector('#faltadas')
const dadasInput = document.querySelector('#dadas')
const totaisInput = document.querySelector('#totais')
const maxFaltasInput = document.querySelector('#maxFaltas')
const resultado = document.querySelector('#resultado')
const campos = [faltadasInput, dadasInput, totaisInput, maxFaltasInput]

/*
 * Cálculos.
 *
 * O limite é tratado em centésimos de porcentagem (25% = 2500) para que as
 * contas usem números inteiros e não sofram com arredondamento de decimais.
 */
const CEM_POR_CENTO = 10000

function converterLimite(maxFaltas) {
  return Math.round(maxFaltas * 100)
}

function calcularPorcentagem(faltadas, aulas) {
  return (faltadas / aulas) * 100
}

function estaAcimaDoLimite(faltadas, aulas, limite) {
  return faltadas * CEM_POR_CENTO > limite * aulas
}

function calcularMaximoDeFaltas(totais, limite) {
  return Math.floor((totais * limite) / CEM_POR_CENTO)
}

// Quantas das próximas aulas podem ser perdidas sem passar do limite.
function calcularFaltasPossiveis(faltadas, dadas, limite) {
  if (limite >= CEM_POR_CENTO) return Infinity
  const folga = limite * dadas - faltadas * CEM_POR_CENTO
  return Math.max(0, Math.floor(folga / (CEM_POR_CENTO - limite)))
}

// Quantas aulas seguidas precisam ser assistidas para voltar ao limite.
function calcularAulasParaRecuperar(faltadas, dadas, limite) {
  if (limite === 0) return faltadas > 0 ? Infinity : 0
  const excesso = faltadas * CEM_POR_CENTO - limite * dadas
  return Math.max(0, Math.ceil(excesso / limite))
}

function analisarAulasDadas(faltadas, dadas, totais, limite) {
  const aulasRestantes = totais === null ? Infinity : totais - dadas
  return {
    porcentagem: calcularPorcentagem(faltadas, dadas),
    acima: estaAcimaDoLimite(faltadas, dadas, limite),
    margem: Math.min(
      calcularFaltasPossiveis(faltadas, dadas, limite),
      aulasRestantes
    ),
    paraRecuperar: calcularAulasParaRecuperar(faltadas, dadas, limite)
  }
}

function analisarAulasTotais(faltadas, dadas, totais, limite) {
  const maximo = calcularMaximoDeFaltas(totais, limite)
  const aulasRestantes = dadas === null ? null : totais - dadas
  return {
    maximo,
    aulasRestantes,
    excesso: Math.max(0, faltadas - maximo),
    margem: Math.max(0, Math.min(maximo - faltadas, aulasRestantes ?? Infinity))
  }
}

/*
 * Leitura e validação.
 */

// null: campo vazio. NaN: conteúdo que não é um número.
function lerCampo(campo) {
  if (campo.validity.badInput) return Number.NaN
  return campo.value === '' ? null : Number(campo.value)
}

function lerDados() {
  return {
    faltadas: lerCampo(faltadasInput),
    dadas: lerCampo(dadasInput),
    totais: lerCampo(totaisInput),
    maxFaltas: lerCampo(maxFaltasInput)
  }
}

// Retorna um Map com o primeiro erro de cada campo.
function validarDados({ faltadas, dadas, totais, maxFaltas }) {
  const erros = new Map()
  const adicionarErro = (campo, mensagem) => {
    if (!erros.has(campo)) erros.set(campo, mensagem)
  }

  if (faltadas === null) {
    adicionarErro(faltadasInput, 'Informe a quantidade de aulas faltadas.')
  } else if (!Number.isInteger(faltadas)) {
    adicionarErro(faltadasInput, 'Use um número inteiro.')
  } else if (faltadas < 0) {
    adicionarErro(faltadasInput, 'As faltas não podem ser negativas.')
  }

  if (dadas === null && totais === null) {
    adicionarErro(dadasInput, 'Informe as aulas dadas ou as aulas totais.')
    adicionarErro(totaisInput, 'Informe as aulas dadas ou as aulas totais.')
  }
  for (const [campo, valor] of [
    [dadasInput, dadas],
    [totaisInput, totais]
  ]) {
    if (valor === null) continue
    if (!Number.isInteger(valor)) {
      adicionarErro(campo, 'Use um número inteiro.')
    } else if (valor <= 0) {
      adicionarErro(campo, 'O número de aulas deve ser maior que zero.')
    }
  }

  if (dadas !== null && totais !== null && dadas > totais) {
    adicionarErro(
      dadasInput,
      'As aulas dadas não podem ser maiores que as aulas totais.'
    )
  }
  if (faltadas !== null && dadas !== null && faltadas > dadas) {
    adicionarErro(
      faltadasInput,
      'As faltas não podem ser maiores que as aulas dadas.'
    )
  }
  if (faltadas !== null && totais !== null && faltadas > totais) {
    adicionarErro(
      faltadasInput,
      'As faltas não podem ser maiores que as aulas totais.'
    )
  }

  if (maxFaltas === null || Number.isNaN(maxFaltas)) {
    adicionarErro(maxFaltasInput, 'Informe a porcentagem máxima de faltas.')
  } else if (maxFaltas < 0 || maxFaltas > 100) {
    adicionarErro(maxFaltasInput, 'Informe uma porcentagem entre 0% e 100%.')
  } else if (converterLimite(maxFaltas) / 100 !== maxFaltas) {
    adicionarErro(maxFaltasInput, 'Use no máximo duas casas decimais.')
  }

  return erros
}

function aplicarValidacao(erros) {
  campos.forEach((campo) => {
    const mensagem = erros.get(campo) ?? ''
    campo.setCustomValidity(mensagem)
    campo.classList.toggle('is-invalid', mensagem !== '')
    campo.setAttribute('aria-invalid', String(mensagem !== ''))
    if (mensagem) {
      document.querySelector(`#${campo.id}-erro`).textContent = mensagem
    }
  })
  formulario.classList.add('was-validated')
}

/*
 * Apresentação.
 */

function formatarNumero(valor) {
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
}

function formatarQuantidade(quantidade, singular) {
  return `${formatarNumero(quantidade)} ${singular}${quantidade === 1 ? '' : 's'}`
}

function criarResposta({ tom, titulo, rotulo, valor, uso, legenda, texto }) {
  const largura = Math.min(100, uso)
  return `
    <section class="resposta tom-${tom}">
      <h3 class="resposta-titulo">${titulo}</h3>
      <p class="resposta-destaque">
        <span class="resposta-rotulo">${rotulo}</span>
        <strong class="resposta-valor">${valor}</strong>
      </p>
      <div
        class="barra"
        role="progressbar"
        aria-label="Parcela do limite de faltas já utilizada"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${Math.round(largura)}"
        aria-valuetext="${legenda}"
      >
        <div class="barra-preenchimento" style="width: ${largura}%"></div>
      </div>
      <p class="barra-legenda">${legenda}</p>
      <p class="resposta-texto">${texto}</p>
    </section>
  `
}

function calcularUso(usado, maximo) {
  if (maximo > 0) return (usado / maximo) * 100
  return usado > 0 ? 100 : 0
}

function criarRespostaDadas(analise, { maxFaltas }, geral) {
  const { porcentagem, acima, margem, paraRecuperar } = analise
  const limite = `${formatarNumero(maxFaltas)}%`
  const resposta = {
    tom: 'sucesso',
    titulo: 'Pelas aulas já dadas',
    rotulo: 'Nas próximas aulas, você pode faltar',
    valor: formatarQuantidade(margem, 'aula'),
    uso: calcularUso(porcentagem, maxFaltas),
    legenda: `${formatarNumero(porcentagem)}% de faltas até agora (limite: ${limite})`,
    texto: 'Essa margem aumenta conforme você assiste a mais aulas.'
  }

  if (acima) {
    resposta.tom = geral?.excesso === 0 ? 'aviso' : 'erro'
    const recuperavel = !geral?.excesso && Number.isFinite(paraRecuperar)
    if (recuperavel) {
      resposta.rotulo = 'Para voltar ao limite, assista a'
      resposta.valor = formatarQuantidade(paraRecuperar, 'aula')
      if (paraRecuperar > 1) resposta.valor += ' seguidas'
      resposta.texto = `Depois disso, você volta a ${limite} de faltas ou menos.`
    } else {
      resposta.rotulo = 'Você pode faltar mais'
      resposta.texto = 'Não é mais possível voltar ao limite.'
    }
  } else if (margem === Infinity) {
    resposta.valor = 'Todas as aulas'
    resposta.texto = 'Com limite de 100%, nenhuma falta ultrapassa o permitido.'
  } else if (margem > 0 && margem === geral?.aulasRestantes) {
    resposta.texto = 'São todas as aulas que ainda restam.'
  } else if (margem === 0) {
    resposta.tom = 'aviso'
    resposta.rotulo = 'Agora você pode faltar'
    resposta.texto = `Se faltar à próxima aula, você passa de ${limite}.`
    if (maxFaltas > 0) {
      resposta.texto += ' Assista a mais aulas para ganhar margem.'
    }
  }
  return criarResposta(resposta)
}

function criarRespostaTotais(analise, { faltadas }) {
  const { maximo, margem, excesso, aulasRestantes } = analise
  const resposta = {
    tom: 'sucesso',
    titulo: 'Até o fim da disciplina',
    rotulo: 'Você ainda pode faltar',
    valor: formatarQuantidade(margem, 'aula'),
    uso: calcularUso(faltadas, maximo),
    legenda: `Faltas usadas: ${formatarNumero(faltadas)} de ${formatarNumero(maximo)}`,
    texto: ''
  }

  if (aulasRestantes) {
    resposta.texto =
      margem === aulasRestantes
        ? 'São todas as aulas que ainda restam.'
        : `${aulasRestantes === 1 ? 'Resta' : 'Restam'} ${formatarQuantidade(aulasRestantes, 'aula')} na disciplina.`
  } else if (aulasRestantes === null) {
    resposta.texto = 'Considerando todas as aulas previstas.'
  }

  if (excesso > 0) {
    resposta.tom = 'erro'
    resposta.rotulo = 'Você passou do limite em'
    resposta.valor = formatarQuantidade(excesso, 'falta')
  } else if (aulasRestantes === 0) {
    resposta.rotulo = 'Você terminou com'
    resposta.valor = formatarQuantidade(faltadas, 'falta')
  } else if (margem === 0) {
    resposta.tom = 'aviso'
  }
  if (aulasRestantes === 0) {
    resposta.texto = 'Todas as aulas da disciplina já foram dadas.'
  }
  return criarResposta(resposta)
}

// O total de aulas, quando conhecido, é o que define a situação do aluno.
function definirSituacao(porDadas, porTotais) {
  if (porTotais) {
    if (porTotais.excesso > 0) return ['erro', 'Você passou do limite']
    if (porTotais.aulasRestantes === 0) {
      return ['sucesso', 'Você terminou dentro do limite']
    }
    if (porTotais.margem === 0) return ['aviso', 'Você não pode mais faltar']
    if (porDadas?.acima) {
      return ['aviso', 'Acima do limite por enquanto, mas dá para recuperar']
    }
    return ['sucesso', 'Você está dentro do limite']
  }
  if (porDadas.acima) return ['erro', 'Você está acima do limite']
  if (porDadas.margem === 0) {
    return ['aviso', 'Você está dentro do limite, mas sem margem']
  }
  return ['sucesso', 'Você está dentro do limite']
}

function criarDetalhes(dados, porDadas, porTotais) {
  const linhas = [['Aulas faltadas', formatarNumero(dados.faltadas)]]
  if (porDadas) {
    linhas.push(
      ['Aulas dadas', formatarNumero(dados.dadas)],
      ['Porcentagem de faltas', `${formatarNumero(porDadas.porcentagem)}%`]
    )
  }
  linhas.push(['Limite de faltas', `${formatarNumero(dados.maxFaltas)}%`])
  if (porTotais) {
    linhas.push(
      ['Aulas totais', formatarNumero(dados.totais)],
      ['Máximo de faltas na disciplina', formatarNumero(porTotais.maximo)]
    )
    if (porTotais.aulasRestantes !== null) {
      linhas.push(['Aulas restantes', formatarNumero(porTotais.aulasRestantes)])
    }
  }
  return `
    <details class="detalhes">
      <summary>Ver detalhes do cálculo</summary>
      <dl>
        ${linhas.map(([nome, valor]) => `<div><dt>${nome}</dt><dd>${valor}</dd></div>`).join('')}
      </dl>
    </details>
  `
}

function mostrarResultado(dados) {
  const { faltadas, dadas, totais, maxFaltas } = dados
  const limite = converterLimite(maxFaltas)
  const porTotais =
    totais === null
      ? null
      : analisarAulasTotais(faltadas, dadas, totais, limite)
  const porDadas =
    dadas === null ? null : analisarAulasDadas(faltadas, dadas, totais, limite)
  const [tom, titulo] = definirSituacao(porDadas, porTotais)

  let respostas = ''
  if (porTotais) respostas += criarRespostaTotais(porTotais, dados)
  // Com a disciplina encerrada, não há próximas aulas para calcular margem.
  if (porDadas && porTotais?.aulasRestantes !== 0) {
    respostas += criarRespostaDadas(porDadas, dados, porTotais)
  }

  resultado.className = `resultado tom-${tom} mt-4`
  resultado.innerHTML = `
    <h2 class="situacao">${titulo}</h2>
    <div class="respostas">${respostas}</div>
    ${criarDetalhes(dados, porDadas, porTotais)}
  `
}

formulario.addEventListener('submit', (event) => {
  event.preventDefault()
  const dados = lerDados()
  const erros = validarDados(dados)
  aplicarValidacao(erros)
  if (erros.size > 0) {
    resultado.replaceChildren()
    campos.find((campo) => erros.has(campo)).focus()
    return
  }
  mostrarResultado(dados)
})

campos.forEach((campo) => {
  campo.addEventListener('input', () => {
    if (formulario.classList.contains('was-validated')) {
      aplicarValidacao(validarDados(lerDados()))
    }
  })
})

/*
 * Efeito de ondulação (ripple) do Material Design.
 */
const botaoCalcular = document.querySelector('.btn-calcular')

botaoCalcular.addEventListener('pointerdown', (event) => {
  const { left, top, width, height } = botaoCalcular.getBoundingClientRect()
  const ondulacao = document.createElement('span')
  ondulacao.className = 'ondulacao'
  ondulacao.style.width = `${2 * Math.hypot(width, height)}px`
  ondulacao.style.left = `${event.clientX - left}px`
  ondulacao.style.top = `${event.clientY - top}px`
  ondulacao.addEventListener('animationend', () => ondulacao.remove())
  botaoCalcular.append(ondulacao)
})
