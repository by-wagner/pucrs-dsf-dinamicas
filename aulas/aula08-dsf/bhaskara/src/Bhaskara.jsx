export function delta(a, b, c) {
    const A = Number(a), B = Number(b), C = Number(c);
    return B * B - 4 * A * C;
}

export function raizes(a, b, c) {
    const A = Number(a), B = Number(b), C = Number(c);

    if (Number.isNaN(A) || Number.isNaN(B) || Number.isNaN(C)) {
        return 'Valores inválidos';
    }
    if (A === 0) {
        if (B === 0) return 'Não é equação válida';
        const x = -C / B;
        return `Equação linear: x = ${x}`;
    }

    const d = delta(A, B, C);
    if (d < 0) return 'Sem raízes reais';

    const x1 = (-B + Math.sqrt(d)) / (2 * A);
    const x2 = (-B - Math.sqrt(d)) / (2 * A);
    return `Δ = ${d} | x1 = ${x1} | x2 = ${x2}`;
}