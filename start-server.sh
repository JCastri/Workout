#!/bin/bash

# Script para iniciar servidor local
# Uso: ./start-server.sh

echo "🏋️  Iniciando servidor local para Workout Timer..."
echo ""

# Verificar si Python3 está instalado
if command -v python3 &> /dev/null; then
    echo "✓ Python3 encontrado"
    echo "📡 Servidor corriendo en:"
    echo "   Local:   http://localhost:8000"
    echo "   Red:     http://$(hostname -I | awk '{print $1}'):8000"
    echo ""
    echo "💡 Presiona Ctrl+C para detener"
    echo ""
    python3 -m http.server 8000
    
# Verificar si Node.js está instalado
elif command -v npx &> /dev/null; then
    echo "✓ Node.js encontrado"
    echo "📡 Iniciando servidor..."
    npx http-server -p 8000 -c-1
    
# Verificar si PHP está instalado
elif command -v php &> /dev/null; then
    echo "✓ PHP encontrado"
    echo "📡 Servidor corriendo en http://localhost:8000"
    echo ""
    echo "💡 Presiona Ctrl+C para detener"
    echo ""
    php -S localhost:8000
    
else
    echo "❌ No se encontró Python3, Node.js o PHP"
    echo ""
    echo "Instala uno de los siguientes:"
    echo "  - Python 3: https://python.org"
    echo "  - Node.js: https://nodejs.org"
    echo "  - PHP: https://php.net"
fi
