function checkSMS() {

    let sms = document.getElementById("smsText").value.toLowerCase();

    let result = document.getElementById("result");

    let scamWords = [
        "lottery",
        "winner",
        "won",
        "prize",
        "claim",
        "click here",
        "kyc",
        "update account",
        "bank account blocked",
        "verify now",
        "otp",
        "urgent",
        "gift",
        "free money",
        "cash reward",
        "congratulations"
    ];

    let scamScore = 0;

    for(let i = 0; i < scamWords.length; i++) {
        if(sms.includes(scamWords[i])) {
            scamScore++;
        }
    }

    if(scamScore >= 3) {
        result.innerHTML = "🚨 High Risk Scam Message";
        result.style.backgroundColor = "#ffcccc";
        result.style.color = "#cc0000";
    }
    else if(scamScore >= 1) {
        result.innerHTML = "⚠️ Suspicious Message";
        result.style.backgroundColor = "#fff0b3";
        result.style.color = "#cc8800";
    }
    else {
        result.innerHTML = "✅ Message Looks Safe";
        result.style.backgroundColor = "#d4edda";
        result.style.color = "#155724";
    }
}