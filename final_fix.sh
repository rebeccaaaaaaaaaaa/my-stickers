#!/bin/bash

# Corrigir palavras que ainda possam estar erradas
for file in $(find . -name "*.md" -o -name "*.txt" -o -name "*.tsx" -o -name "*.ts" | grep -v node_modules); do
  # Correções finais
  sed -i 's/Comecando/Começando/g' "$file"
  sed -i 's/comecando/começando/g' "$file"
  
  sed -i 's/Dependencias/Dependências/g' "$file"
  sed -i 's/dependencias/dependências/g' "$file"
  
  sed -i 's/Instalacao/Instalação/g' "$file"
  sed -i 's/instalacao/instalação/g' "$file"
  
  sed -i 's/Animacoes/Animações/g' "$file"
  sed -i 's/animacoes/animações/g' "$file"
  
  sed -i 's/Interacoes/Interações/g' "$file"
  sed -i 's/interacoes/interações/g' "$file"
  
  sed -i 's/Visualizacao/Visualização/g' "$file"
  sed -i 's/visualizacao/visualização/g' "$file"
  
  sed -i 's/Alternancia/Alternância/g' "$file"
  sed -i 's/alternancia/alternância/g' "$file"
  
  sed -i 's/Persistencia/Persistência/g' "$file"
  sed -i 's/persistencia/persistência/g' "$file"
  
  sed -i 's/Navegacao/Navegação/g' "$file"
  sed -i 's/navegacao/navegação/g' "$file"
  
  sed -i 's/Descricao/Descrição/g' "$file"
  sed -i 's/descricao/descrição/g' "$file"
  
  sed -i 's/Sugestoes/Sugestões/g' "$file"
  sed -i 's/sugestoes/sugestões/g' "$file"
  
  sed -i 's/Analise/Análise/g' "$file"
  sed -i 's/analise/análise/g' "$file"
  
  sed -i 's/Simulacao/Simulação/g' "$file"
  sed -i 's/simulacao/simulação/g' "$file"
  
  sed -i 's/Autenticacao/Autenticação/g' "$file"
  sed -i 's/autenticacao/autenticação/g' "$file"
  
  sed -i 's/Pontuacao/Pontuação/g' "$file"
  sed -i 's/pontuacao/pontuação/g' "$file"
  
  sed -i 's/Gamificacao/Gamificação/g' "$file"
  sed -i 's/gamificacao/gamificação/g' "$file"
  
  sed -i 's/Filtros avanados/Filtros avançados/g' "$file"
  sed -i 's/filtros avanados/filtros avançados/g' "$file"
  
  sed -i 's/Historico/Histórico/g' "$file"
  sed -i 's/historico/histórico/g' "$file"
  
  sed -i 's/Notificacoes/Notificações/g' "$file"
  sed -i 's/notificacoes/notificações/g' "$file"
  
  sed -i 's/Integracao/Integração/g' "$file"
  sed -i 's/integracao/integração/g' "$file"
  
  sed -i 's/Licenca/Licença/g' "$file"
  sed -i 's/licenca/licença/g' "$file"
  
  sed -i 's/Suporte/Suporte/g' "$file"
  sed -i 's/suporte/suporte/g' "$file"
  
  sed -i 's/Componentes reutilizveis/Componentes reutilizáveis/g' "$file"
  sed -i 's/componentes reutilizveis/componentes reutilizáveis/g' "$file"
  
  sed -i 's/Pginas da aplicao/Páginas da aplicação/g' "$file"
  sed -i 's/pginas da aplicao/páginas da aplicação/g' "$file"
  
  sed -i 's/Caractersticas/Características/g' "$file"
  sed -i 's/caracteristicas/características/g' "$file"
  
  sed -i 's/Experincia/Experiência/g' "$file"
  sed -i 's/experincia/experiência/g' "$file"
  
  sed -i 's/Transies/Transições/g' "$file"
  sed -i 's/transies/transições/g' "$file"
  
  sed -i 's/Micro-interaes/Micro-interações/g' "$file"
  sed -i 's/micro-interaes/micro-interações/g' "$file"
  
  sed -i 's/Efeitos de entrada\/sada/Efeitos de entrada\/saída/g' "$file"
  sed -i 's/efeitos de entrada\/sada/efeitos de entrada\/saída/g' "$file"
  
  sed -i 's/Alternncia/Alternância/g' "$file"
  sed -i 's/alternncia/alternância/g' "$file"
  
  sed -i 's/Preferncias/Preferências/g' "$file"
  sed -i 's/preferncias/preferências/g' "$file"
  
  sed -i 's/Expanso/Expansão/g' "$file"
  sed -i 's/expanso/expansão/g' "$file"
  
  sed -i 's/Sesses/Sessões/g' "$file"
  sed -i 's/sesses/sessões/g' "$file"
  
  sed -i 's/Botes/Botões/g' "$file"
  sed -i 's/botes/botões/g' "$file"
  
  sed -i 's/Possveis/Possíveis/g' "$file"
  sed -i 's/possveis/possíveis/g' "$file"
  
  sed -i 's/Automticas/Automáticas/g' "$file"
  sed -i 's/automticas/automáticas/g' "$file"
  
  sed -i 's/Uteis/Úteis/g' "$file"
  sed -i 's/uteis/úteis/g' "$file"
  
  sed -i 's/Voce/Você/g' "$file"
  sed -i 's/voce/você/g' "$file"
  
  sed -i 's/Proximos/Próximos/g' "$file"
  sed -i 's/proximos/próximos/g' "$file"
  
  sed -i 's/Duvidas/Dúvidas/g' "$file"
  sed -i 's/duvidas/dúvidas/g' "$file"
  
  sed -i 's/Codigo/Código/g' "$file"
  sed -i 's/codigo/código/g' "$file"
done

echo "Correcoes finais concluidas!"
