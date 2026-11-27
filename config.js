/* ================= QUEVO SITE SETTINGS =================
   Edit this one file to change the release status and links for the whole site.

   BEFORE the App Store launch:  released: false   (the site says "Coming soon to the App Store.")
   AFTER Apple approves Quevo:   1) released: true
                                 2) appStoreUrl: paste your App Store link
   When both are set, the site shows the App Store button and a QR code,
   and quevoparty.com/download sends visitors to the App Store.
*/
var QUEVO_CONFIG = {
  released: false,
  appStoreUrl: "",                     // e.g. "https://apps.apple.com/app/idXXXXXXXXXX"
  siteUrl: "https://quevoparty.com",   // your website, no trailing slash
  downloadPath: "/download"            // the short link used on the QR code and business cards
};
