const str = 'amit kumar';
//ramuk tima

function reverse(value) {
    let name = "";
    for (let i = value.length - 1; i >= 0; i--) {
        name=name+value[i];
    }
    console.log(name);
}
reverse(str);
