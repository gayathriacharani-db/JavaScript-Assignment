function processData(...values) {

    let result = {
        sum: 0,
        booleans: [],
        reversedStrings: []
    };

    for (let v of values) {

        if (typeof v === "number") {
            result.sum += v;
        }

        else if (typeof v === "boolean") {
            result.booleans.push(v);
        }

        else if (typeof v === "string") {

            let reversed = "";

            for (let i = v.length - 1; i >= 0; i--) {
                reversed += v[i];
            }

            result.reversedStrings.push(reversed);
        }

    }

    return result;
}

console.log(processData(10, "JavaScript", false, 5, "Code", true));
