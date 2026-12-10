.PHONY: start

# Sobe o leitor e abre o navegador.
# OPEN=0 não abre o navegador. PORT muda a porta (padrão 3000).
start:
	npm install --no-fund --no-audit
	npm start
