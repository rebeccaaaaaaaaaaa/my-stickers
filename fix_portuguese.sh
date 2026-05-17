#!/bin/bash

# Funcao para substituir palavras
fix_file() {
  local file=$1
  
  # Substituicoes comuns
  sed -i 's/colecao/coleção/g' "$file"
  sed -i 's/Colecao/Coleção/g' "$file"
  sed -i 's/COLECAO/COLEÇÃO/g' "$file"
  
  sed -i 's/Nao /Não /g' "$file"
  sed -i 's/nao /não /g' "$file"
  sed -i 's/nao$/não/g' "$file"
  
  sed -i 's/pais/país/g' "$file"
  sed -i 's/Pais/País/g' "$file"
  
  sed -i 's/multiplas/múltiplas/g' "$file"
  sed -i 's/Multiplas/Múltiplas/g' "$file"
  
  sed -i 's/opcoes/opções/g' "$file"
  sed -i 's/Opcoes/Opções/g' "$file"
  
  sed -i 's/Estatisticas/Estatísticas/g' "$file"
  sed -i 's/estatisticas/estatísticas/g' "$file"
  
  sed -i 's/usuario/usuário/g' "$file"
  sed -i 's/Usuario/Usuário/g' "$file"
  sed -i 's/usuarios/usuários/g' "$file"
  sed -i 's/Usuarios/Usuários/g' "$file"
  
  sed -i 's/rapida/rápida/g' "$file"
  sed -i 's/Rapida/Rápida/g' "$file"
  
  sed -i 's/numero/número/g' "$file"
  sed -i 's/Numero/Número/g' "$file"
  sed -i 's/numeros/números/g' "$file"
  sed -i 's/Numeros/Números/g' "$file"
  
  sed -i 's/Pagina/Página/g' "$file"
  sed -i 's/pagina/página/g' "$file"
  sed -i 's/Paginas/Páginas/g' "$file"
  sed -i 's/paginas/páginas/g' "$file"
  
  sed -i 's/secoes/seções/g' "$file"
  sed -i 's/Secoes/Seções/g' "$file"
  
  sed -i 's/inteligente/inteligente/g' "$file"
  sed -i 's/inteligencia/inteligência/g' "$file"
  
  sed -i 's/selecao/seleção/g' "$file"
  sed -i 's/Selecao/Seleção/g' "$file"
  
  sed -i 's/producao/produção/g' "$file"
  sed -i 's/Producao/Produção/g' "$file"
  
  sed -i 's/Tambem/Também/g' "$file"
  sed -i 's/tambem/também/g' "$file"
  
  sed -i 's/responsavel/responsável/g' "$file"
  sed -i 's/Responsavel/Responsável/g' "$file"
  
  sed -i 's/detalhes/detalhes/g' "$file"
  sed -i 's/Detalhes/Detalhes/g' "$file"
  
  sed -i 's/funcoes/funções/g' "$file"
  sed -i 's/Funcoes/Funções/g' "$file"
  
  sed -i 's/dados/dados/g' "$file"
  sed -i 's/Dados/Dados/g' "$file"
  
  sed -i 's/composicao/composição/g' "$file"
  sed -i 's/Composicao/Composição/g' "$file"
  
  sed -i 's/otimizacao/otimização/g' "$file"
  sed -i 's/Otimizacao/Otimização/g' "$file"
}

# Processar arquivos markdown
for file in *.md *.txt; do
  if [ -f "$file" ]; then
    echo "Corrigindo: $file"
    fix_file "$file"
  fi
done

# Processar arquivos TypeScript/TSX
find src -type f \( -name "*.ts" -o -name "*.tsx" \) | while read file; do
  echo "Corrigindo: $file"
  fix_file "$file"
done

echo "Correcoes concluidas!"
