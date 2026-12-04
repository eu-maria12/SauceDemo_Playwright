# Projeto de Testes Automatizados - SauceDemo

## Sobre o projeto

Este projeto foi desenvolvido como atividade prática da disciplina de Garantia da Qualidade de Software e Ética Profissional.

O objetivo é realizar testes automatizados em uma aplicação web de demonstração, verificando funcionalidades importantes do sistema SauceDemo.

## Ferramentas utilizadas

- JavaScript
- Playwright Test
- Node.js
- Visual Studio Code

## Cenários de teste

Foram desenvolvidos quatro cenários de teste:

1. Login com dados válidos (cenário positivo).
2. Tentativa de login com senha inválida (cenário negativo).
3. Tentativa de continuar o checkout sem preencher os campos obrigatórios (validação de dados).
4. Finalização de compra utilizando dados fictícios.

## Proteção dos dados

Os testes utilizam dados fictícios e informações de demonstração, sem utilizar dados pessoais reais.

## Como executar o projeto

1. Instale o Node.js.
2. Baixe ou clone este repositório.
3. Abra a pasta do projeto no terminal.
4. Execute:

   ```bash
   npm install
   ```

5. Instale os navegadores do Playwright:

   ```bash
   npx playwright install
   ```

6. Execute os testes:

   ```bash
   npx playwright test
   ```

## Aplicação testada

https://www.saucedemo.com/

## Dados utilizados nos testes

Credenciais de acesso à aplicação SauceDemo:

- Usuário: `standard_user`
- Senha: `secret_sauce`

Os dados informados para o checkout também são fictícios e estão armazenados no arquivo `dados-teste.json`.

## Resultado

Os quatro cenários foram executados nos navegadores Chromium, Firefox e WebKit, totalizando 12 execuções aprovadas.
