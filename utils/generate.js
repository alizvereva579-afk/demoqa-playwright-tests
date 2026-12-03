export function generateName() {
    let names = ['Ivam','Andrey','Oleg','Maria','Elena','Alina'];
    let nameGen = Math.floor(Math.random() * names.length);
    return names[nameGen]
};
export function generateEmail(name) {
    let email = Math.floor(Math.random() * 100000);
    return `${name}_${email}@gmail.com`
};
export function generateLast() {
    let lastname  = ['Ivanov','Smith','Dostoevsky','Tolstoy','Lermontov','Zamyatin'];
    let last = Math.floor(Math.random() * lastname.length);
    return lastname[last]
};