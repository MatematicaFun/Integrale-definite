let current = {};

function randomInt(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateIntegral(){

    const a = randomInt(1,5);
    const b = randomInt(1,6);
    const n = randomInt(1,3);

    const lower = randomInt(0,5);
    const upper = randomInt(6,11);

    // calcul rezultat
    const primitiveUpper =
        (a/(n+1)) * Math.pow(upper, n+1)
        + b * upper;

    const primitiveLower =
        (a/(n+1)) * Math.pow(lower, n+1)
        + b * lower;

    const result = primitiveUpper - primitiveLower;

    current = {
        a,
        b,
        n,
        lower,
        upper,
        result
    };

    document.getElementById("integral").innerHTML = `
        \\[
        \\int_{${lower}}^{${upper}}
        (${a}x^{${n}} + ${b})dx
        \\]
    `;

    document.getElementById("result").innerHTML = "";
    document.getElementById("solution").innerHTML = "";
    document.getElementById("answer").value = "";

    MathJax.typesetPromise();
}

function checkAnswer(){

    const userAnswer =
        parseFloat(document.getElementById("answer").value);

    const resultDiv =
        document.getElementById("result");

    if(Math.abs(userAnswer - current.result) < 0.01){

        resultDiv.innerHTML = `
            <span class="correct">
                ✔ Corect!
            </span>
        `;

    } else {

        resultDiv.innerHTML = `
            <span class="wrong">
                ✘ Greșit!
                Rezultatul corect este
                ${current.result.toFixed(2)}
            </span>
        `;
    }

    const {
        a,
        b,
        n,
        lower,
        upper
    } = current;

    const primitive =
        `F(x)=\\frac{${a}}{${n+1}}x^{${n+1}}+${b}x`;

    document.getElementById("solution").innerHTML = `
        <h2 style="margin-bottom:15px;color:#60a5fa;">
            Rezolvare pas cu pas
        </h2>

        <p>
        Integrala:
        \\[
        \\int_{${lower}}^{${upper}}
        (${a}x^{${n}}+${b})dx
        \\]
        </p>

        <br>

        <p>
        Aplicăm regula:
        \\[
        \\int x^n dx=
        \\frac{x^{n+1}}{n+1}
        \\]
        </p>

        <br>

        <p>
        Primitiva funcției:
        \\[
        ${primitive}
        \\]
        </p>

        <br>

        <p>
        Formula integralei definite:
        \\[
        \\int_a^b f(x)dx = F(b)-F(a)
        \\]
        </p>

        <br>

        <p>
        Calculăm:
        \\[
        F(${upper}) =
        \\frac{${a}}{${n+1}}
        \\cdot ${upper}^{${n+1}}
        +
        ${b}
        \\cdot ${upper}
        \\]
        </p>

        <br>

        <p>
        \\[
        F(${lower}) =
        \\frac{${a}}{${n+1}}
        \\cdot ${lower}^{${n+1}}
        +
        ${b}
        \\cdot ${lower}
        \\]
        </p>

        <br>

        <p>
        Rezultatul final:
        \\[
        ${current.result.toFixed(2)}
        \\]
        </p>
    `;

    MathJax.typesetPromise();
}

generateIntegral();