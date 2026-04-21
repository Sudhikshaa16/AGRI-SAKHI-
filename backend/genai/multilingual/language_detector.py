from langdetect import detect

SUPPORTED_LANGUAGES = {
    "ml": "Malayalam",
    "ta": "Tamil",
    "en": "English"
}

def detect_language(text):

    try:
        lang = detect(text)

        if lang in SUPPORTED_LANGUAGES:
            return lang
        else:
            return "en"

    except:
        return "en"