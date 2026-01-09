export function mockEmbed(text: string): number[] {
    // deterministic based on text length and char codes
    const vec = new Array(1536).fill(0).map((_, i) => {
        return Math.sin(text.length * i + (text.charCodeAt(0) || 0));
    });
    return vec;
}
