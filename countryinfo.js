const countries = {
  "malaysia" : {
    emoji : "🇲🇾",
    funfact : "Malaysia boasts a population with a diverse array of ethnics and religious beliefs"
  },
  "japan" : {
    emoji: "🇯🇵",
    funfact: "Japan has anime, and anime."
  },
  "italy" : {
    emoji : "🇮🇹",
    funfact: "🤌🤌🤌🤌🤌🤌🤌🤌🍕."
  },
  "brazil" : {
    emoji: "🇧🇷",
    funfact: "you are going to brazil."
  }
};

export function country (country){
  return countries[country];
}