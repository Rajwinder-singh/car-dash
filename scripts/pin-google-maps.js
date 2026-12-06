const fs = require('fs');

const file = 'node_modules/@googlemaps/react-native-navigation-sdk/react-native-navigation-sdk.podspec';
const pin = '  spm_dependency(s, url: "https://github.com/googlemaps/ios-maps-sdk", requirement: { kind: "exactVersion", version: "11.3.0" }, products: ["GoogleMaps"])\n';
const anchor = '  install_modules_dependencies(s)';

let spec = fs.readFileSync(file, 'utf8');
if (!/ios-navigation-sdk[\s\S]*version: "11\.3\.0"/.test(spec)) {
  throw new Error('Navigation SDK no longer pins GoogleNavigation 11.3.0; update or remove scripts/pin-google-maps.js');
}
if (!spec.includes('ios-maps-sdk')) {
  if (!spec.includes(anchor)) throw new Error('podspec layout changed; cannot pin GoogleMaps');
  spec = spec.replace(anchor, pin + anchor);
  fs.writeFileSync(file, spec);
}
console.log('GoogleMaps pinned to 11.3.0 to match GoogleNavigation 11.3.0');
