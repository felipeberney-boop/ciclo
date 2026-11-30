#!/bin/sh
# Publica la app en Netlify (https://ciclo-udesa.netlify.app/) sin las fotos de Vogue bajadas para la demo sin red.
# Uso, desde la raíz del repo:   sh codigo/publicar_netlify.sh
#
# Por qué existe (30/11): `netlify deploy --dir app` sube la carpeta app/ tal como está en el disco y no mira .gitignore.
# Con app/fotos_offline/ llena (codigo/bajar_fotos_offline.js), subiría unas 1.100 fotos de Vogue, que no se publican.
# Este script copia app/ a una carpeta temporal sin fotos_offline/, publica esa copia como borrador y la pone en
# producción (restoreSiteDeploy), como se hace desde el 03/11. GitHub Pages no tiene este problema: publica lo que está
# en git, y la carpeta está en .gitignore.
set -e
SITIO=ccf2ee73-2400-4eb4-8d2f-b8f2ea43a5e8
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
rsync -a --exclude 'fotos_offline/' --exclude '.DS_Store' app/ "$TMP/app/"
if [ -e "$TMP/app/fotos_offline" ]; then echo "fotos_offline se coló en la copia: no publico" >&2; exit 1; fi
ID=$(npx -y netlify-cli deploy --dir "$TMP/app" --functions netlify/functions --json | python3 -c "import json,sys;print(json.load(sys.stdin)['deploy_id'])")
npx -y netlify-cli api restoreSiteDeploy --data "{\"site_id\":\"$SITIO\",\"deploy_id\":\"$ID\"}" | python3 -c "import json,sys;d=json.load(sys.stdin);print('Netlify:',d.get('state'),d.get('published_at'))"
echo "Publicado sin app/fotos_offline/ (deploy $ID)."
