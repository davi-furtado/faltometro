# Faltômetro

Calculadora web para analisar a frequência escolar a partir da quantidade de faltas, aulas dadas e/ou aulas totais.

[Acesse a calculadora](https://davi-furtado.github.io/faltometro/)

O sistema permite utilizar diferentes informações disponíveis sem precisar escolher manualmente um "modo".

## Funcionalidades

* Cálculo da porcentagem atual de faltas.
* Definição personalizada do limite máximo de faltas.
* Cálculo de faltas possíveis considerando as aulas já dadas.
* Cálculo do máximo de faltas permitido durante toda a disciplina.
* Cálculo das faltas restantes.
* Cálculo de quantas aulas seguidas assistir para voltar ao limite.
* Cálculo das aulas restantes quando as aulas dadas e totais são informadas.
* Resultado adaptado aos dados fornecidos.
* Validação dos valores informados.
* Interface responsiva em modo escuro.
* Interface no estilo Material Design 3, construída com CSS próprio sobre o Bootstrap.
* Validação do formulário com JavaScript e classes Bootstrap.

## Como usar

O formulário possui quatro informações:

### Aulas faltadas

Quantidade de aulas que o aluno já faltou.
Esse campo é obrigatório.

### Aulas dadas

Quantidade de aulas que já foram ministradas.
É opcional, mas deve ser informado caso as aulas totais não sejam conhecidas.

### Aulas totais

Quantidade total de aulas previstas para a disciplina.
Também é opcional, mas pelo menos uma entre **aulas dadas** e **aulas totais** deve ser informada.

### Porcentagem máxima de faltas

Limite de faltas permitido.
O valor padrão é `25%`, mas pode ser alterado.

## Formas de utilização

### Apenas aulas dadas

Exemplo:

```text
Faltas: 8
Aulas dadas: 40
Limite: 25%
```

O sistema calcula a porcentagem atual:

$$
\frac{8}{40} \cdot 100 = 20\%
$$

E mostra em destaque quantas das próximas aulas podem ser perdidas sem ultrapassar o limite
(neste exemplo, 2). Se o limite já foi ultrapassado, mostra quantas aulas seguidas é preciso
assistir para voltar a ele. Esse modo atende disciplinas em que o professor não informa o
total de aulas previstas.

### Apenas aulas totais

Exemplo:

```text
Faltas: 8
Aulas totais: 80
Limite: 25%
```

O máximo permitido é:

$$
80 \cdot 0.25 = 20 \text{ faltas}
$$

Portanto:

$$
20 - 8 = 12 \text{ faltas restantes}
$$

### Aulas dadas e aulas totais

Quando os dois valores são informados, o sistema consegue apresentar uma visão mais completa:

* porcentagem atual de faltas;
* máximo de faltas permitido;
* faltas restantes na disciplina;
* quantidade de aulas que ainda serão dadas.

Exemplo:

```text
Faltas: 8
Aulas dadas: 40
Aulas totais: 80
Limite: 25%
```

Resultado:

```text
Porcentagem atual: 20%
Máximo de faltas: 20
Faltas restantes: 12
Aulas restantes: 40
```

Quando os dois campos são preenchidos, o resultado destaca duas respostas:

* **até o fim da disciplina**: quantas faltas ainda cabem no total de aulas previstas;
* **pelas aulas já dadas**: quantas das próximas aulas podem ser perdidas agora.

O total de aulas define a situação geral. Se a porcentagem atual está acima do limite, mas o
máximo da disciplina ainda não foi atingido, o resultado avisa que dá para recuperar. Nenhuma
das duas margens passa da quantidade de aulas restantes. Os demais números ficam em
"Ver detalhes do cálculo".

## Cálculos

### Porcentagem atual

Quando as aulas dadas são conhecidas:

$$
\frac{\text{faltas}}{\text{aulas dadas}} \cdot 100
$$

### Máximo de faltas

Quando as aulas totais são conhecidas:

$$
\text{aulas totais} \cdot \text{limite}
$$

### Faltas restantes

$$
\text{máximo de faltas} - \text{faltas atuais}
$$

### Faltas possíveis considerando aulas já dadas

Quando o limite é L:

$$
\frac{L \cdot \text{aulas dadas} - \text{faltas}}{1 - L}
$$

O resultado é arredondado para baixo para garantir que o limite não seja ultrapassado.

Para o limite tradicional de 25%, essa fórmula é equivalente a:

$$
\frac{\text{aulas dadas} - 4 \cdot \text{faltas}}{3}
$$

### Aulas para voltar ao limite

Quando a porcentagem atual está acima do limite L:

$$
\frac{\text{faltas}}{L} - \text{aulas dadas}
$$

O resultado é arredondado para cima.

Para evitar erros de arredondamento com decimais, o código faz essas contas com o limite em
centésimos de porcentagem (25% = 2500).

## Validações

O sistema impede:

* campos obrigatórios vazios;
* quantidades de aulas ou faltas que não sejam números inteiros;
* faltas negativas;
* quantidade de aulas dadas igual ou menor que zero;
* quantidade de aulas totais igual ou menor que zero;
* faltas maiores que aulas dadas;
* faltas maiores que aulas totais;
* aulas dadas maiores que aulas totais;
* limite de faltas menor que 0%;
* limite de faltas maior que 100%;
* limite de faltas com mais de duas casas decimais;
* ausência simultânea de aulas dadas e aulas totais.

## Tecnologias

* HTML5
* CSS3
* JavaScript

O Bootstrap e a fonte Roboto são baixados como dependências durante o deploy e copiados para os diretórios
públicos por `npm run prepare-assets`. Dessa forma, o site publicado utiliza os
arquivos locais e não depende de CDN.

## Estrutura

```text
faltometro/
│
├── index.html
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── css/
│   └── style.css
├── js/
│   └── script.js
├── package-lock.json
├── package.json
├── scripts/
│   └── copy-assets.js
├── src/
│   ├── css/
│   │   └── bootstrap.min.css
│   ├── fonts/
│   │   └── roboto-latin-wght-normal.woff2
│   └── js/
│       └── bootstrap.bundle.min.js
├── LICENSE
├── README.md
└── .gitignore
```

## Como executar

Não é necessário instalar dependências.

Clone o repositório:

```bash
git clone https://github.com/davi-furtado/faltometro.git
```

Depois abra index.html no navegador.

Também é possível utilizar o Live Server do VS Code.

## Deploy

O workflow do GitHub Pages instala as dependências com `npm ci` e executa:

```bash
npm run prepare-assets
```

Esse comando copia o Bootstrap e a fonte Roboto de `node_modules` para `src/css/`, `src/js/` e `src/fonts/`
antes de criar o artefato publicado.

## Objetivo

Projeto desenvolvido para praticar:

* HTML semântico;
* CSS responsivo;
* JavaScript;
* manipulação do DOM;
* eventos de formulário;
* validação de dados;
* funções;
* separação entre lógica e interface;
* resolução de problemas matemáticos com programação.

## Licença

Este projeto está disponível sob a licença MIT.
Acesse o arquivo [LICENSE](LICENSE) para mais informações.
