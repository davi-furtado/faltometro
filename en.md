<div align="center">

# Faltômetro

_Find out how many classes you can still miss._

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
[![License MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) | 🇺🇸 English

[Open the calculator](https://davi-furtado.github.io/faltometro/)

</div>

## About

A web calculator that shows how many classes you can still miss, based on your absences, the classes already given and/or the total number of classes. The interface is in Portuguese.

![Faltômetro with 8 absences in 40 classes given and 80 classes in total, and the result: within the limit](docs/faltometro.png)

There is no "mode" to choose: the result adapts to the fields you fill in. The project was made to practice semantic HTML, responsive CSS, JavaScript, form validation and solving math problems with code.

## Features

* Absences allowed in the next classes, based on the classes already given.
* Absences left until the end of the course, based on the total number of classes.
* Consecutive classes you must attend to get back within the limit.
* Current absence percentage, maximum number of absences and remaining classes.
* Adjustable absence limit, with up to two decimal places.
* Overall status in the spotlight, with the other numbers under "Ver detalhes do cálculo".
* Information button that opens a modal with every formula and examples.
* Validation with the error message in the field itself.
* Responsive interface, in dark mode, in the Material Design 3 style.

## Installation

### Requirements

- [Node.js](https://nodejs.org/) (deployment uses version 22)

### Steps

```bash
git clone https://github.com/davi-furtado/faltometro.git
cd faltometro
npm ci
npm run dev
```

Open `http://localhost`, or `http://PC-IP` on a phone on the same network. If port 80 is busy or blocked, run `npx serve --listen 4321 .`. Use the server instead of opening the file: links without `.html` do not work when the file is opened directly in the browser.

The `src/` folder is not in the repository: `npm run dev` creates it. Without it, the page opens without Bootstrap and the font, and the modal does not work.

### With Docker

Instead of the steps above, with [Docker](https://docs.docker.com/get-started/get-docker/) installed, run this in the project folder:

```bash
docker build -t faltometro .
docker run --rm -p 80:8080 faltometro
```

Open `http://localhost/`. If port 80 is busy, replace `80:8080` with `8080:8080` and open port 8080.

## Usage

| Field | Required | Description |
| --- | --- | --- |
| Aulas faltadas (absences) | Yes | Classes the student has already missed |
| Aulas dadas (classes given) | Optional* | Classes already taught |
| Aulas totais (total classes) | Optional* | Classes planned for the course |
| Porcentagem máxima de faltas (maximum absence percentage) | Yes | Allowed limit; it starts at `25%` |

\* At least one of the two is needed: **classes given** or **total classes**.

For example, with 8 absences, 40 classes given, 80 classes in total and a 25% limit, you can miss 12 more classes until the end of the course, but only 2 of the next ones without going over the limit for now. This second number grows as you attend more classes.

## Calculations

In the formulas, $L$ is the limit as a decimal (25% = 0.25).

| Result | Formula | Rounding |
| --- | --- | --- |
| Absence percentage | $\frac{\text{absences}}{\text{classes given}} \cdot 100$ | none |
| Absences allowed in the next classes | $\frac{L \cdot \text{classes given} - \text{absences}}{1 - L}$ | down |
| Consecutive classes to get back within the limit | $\frac{\text{absences}}{L} - \text{classes given}$ | up |
| Maximum absences in the course | $\text{total classes} \cdot L$ | down |

Reaching the limit exactly still counts as being within it. The possible statuses, the validations and the remaining formulas are in the [Portuguese README](README.md#situações).

## Development

### Technologies

* HTML5, CSS3 and JavaScript, with no build step
* [Bootstrap](https://getbootstrap.com/): grid, base styles and modal
* [Roboto](https://fontsource.org/fonts/roboto), distributed by Fontsource
* [Biome](https://biomejs.dev/): formatting and linting

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Prepares `src/` and serves the site on port 80, without `.html` in the URLs |
| `npm run prepare-assets` | Copies Bootstrap and Roboto from `node_modules` to `src/` |
| `npm run format` | Formats the code |
| `npm run lint` | Looks for problems in the code |
| `npm run check` | Checks formatting and linting together |

### Publishing

On every push to `main`, GitHub Actions runs `npm ci` and `npm run prepare-assets` and publishes the site to GitHub Pages. The workflow can also be started manually.

### Structure

Generated with [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n`); the comments were added by hand:

```text
faltometro/
├── .github/
│   └── workflows/
│       ├── ci.yml            # checks the code on every push and pull request
│       └── deploy-pages.yml  # publishes to GitHub Pages
├── css/
│   └── style.css             # theme and components
├── docs/
│   └── faltometro.png        # image of this README
├── js/
│   └── script.js             # calculations, validation and display
├── scripts/
│   └── copy-assets.js        # copies the dependencies to src/ (not in Git)
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── biome.json
├── Dockerfile                # Docker image
├── en.md
├── index.html                # page and formulas modal
├── LICENSE
├── nginx.conf                # server of the Docker image
├── package-lock.json
├── package.json
└── README.md                 # this README in Portuguese
```

## Release history

There are no published releases yet. Every change is in the [commit history](https://github.com/davi-furtado/faltometro/commits/main).

## Contributing

Found a bug or have an idea? Open an [issue](https://github.com/davi-furtado/faltometro/issues). To send a change:

1. [Fork](https://github.com/davi-furtado/faltometro/fork) the repository.
2. Create a branch: `git checkout -b my-change`.
3. Commit your change: `git commit -m "Describe the change"`.
4. Push the branch: `git push origin my-change`.
5. Open a pull request.

Before sending, run `npm run check`.

## Authors

- [Davi Reis Furtado](https://github.com/davi-furtado)

## License

Distributed under the MIT license. See the [LICENSE](LICENSE) file.
