// Dãy số giả ngẫu nhiên cố định theo hạt giống: cảnh vẽ lại lần nào cũng như nhau
export const ngau = hat => () => { hat = (hat * 16807 + 11) % 2147483647; return hat / 2147483647; };
