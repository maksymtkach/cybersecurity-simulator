#!/bin/bash

# Генерація самопідписаних SSL сертифікатів для локальної розробки

CERT_DIR="./certs"
DAYS_VALID=365

# Створюємо директорію для сертифікатів
mkdir -p $CERT_DIR

echo "🔐 Generating self-signed SSL certificates..."

# Генеруємо приватний ключ та сертифікат
openssl req -x509 \
  -newkey rsa:4096 \
  -keyout $CERT_DIR/key.pem \
  -out $CERT_DIR/cert.pem \
  -days $DAYS_VALID \
  -nodes \
  -subj "/C=UA/ST=Local/L=Local/O=AuthSimulator/CN=localhost" \
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

if [ $? -eq 0 ]; then
  echo "✅ SSL certificates generated successfully!"
  echo ""
  echo "📁 Files created:"
  echo "   - $CERT_DIR/cert.pem (certificate)"
  echo "   - $CERT_DIR/key.pem (private key)"
  echo ""
  echo "⚠️  To trust the certificate on your system:"
  echo ""
  echo "   macOS:"
  echo "   sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain $CERT_DIR/cert.pem"
  echo ""
  echo "   Linux (Fedora/RHEL):"
  echo "   sudo cp $CERT_DIR/cert.pem /etc/pki/ca-trust/source/anchors/"
  echo "   sudo update-ca-trust"
  echo ""
  echo "   Linux (Ubuntu/Debian):"
  echo "   sudo cp $CERT_DIR/cert.pem /usr/local/share/ca-certificates/localhost.crt"
  echo "   sudo update-ca-certificates"
  echo ""
  echo "   Windows:"
  echo "   Import cert.pem into 'Trusted Root Certification Authorities'"
else
  echo "❌ Failed to generate certificates"
  exit 1
fi
