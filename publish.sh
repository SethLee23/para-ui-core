rm -rf .npmrc
nrm use npm
npm run build
cd dist
npm publish --access public
