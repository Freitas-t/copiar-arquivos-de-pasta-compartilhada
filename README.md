# Copiar Arquivos de Pasta Compartilhada

Automação desenvolvida em Google Apps Script para duplicação recursiva de estruturas de pastas e arquivos no Google Drive.

## Contexto

O projeto surgiu da necessidade de copiar grandes volumes de arquivos entre pastas, preservando seus nomes e estruturas originais, sem precisar realizar cópias e renomeações manualmente.

## Funcionalidades

- Cópia de arquivos e subpastas recursivamente.
- Preservação dos nomes originais.
- Reprodução da hierarquia das pastas.
- Tratamento individual de erros durante a cópia.
- Contabilização de arquivos copiados e pastas criadas.
- Registro das operações realizadas.
- Retorno do link da nova pasta.

## Como utilizar

1. Adicione o arquivo `codigo.gs` a um projeto no Google Apps Script.
2. Configure `PASTA_ORIGEM_ID` e `PASTA_DESTINO_ID`.
3. Certifique-se de possuir as permissões necessárias nas duas pastas.
4. Execute a função `copiarPastaDoCliente()`.

**Importante:** a pasta de destino não deve ser a própria pasta de origem nem estar dentro de sua árvore de subpastas. Novas execuções podem gerar cópias duplicadas.

## Tecnologias

- JavaScript
- Google Apps Script
- Google Drive — DriveApp

## Status

Solução desenvolvida para atender a uma necessidade operacional real.
