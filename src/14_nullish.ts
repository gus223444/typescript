type User = {
    name: string
    email?: string
    adress?: {
        city: string
    }
}

const luna: User = {
    name: '루나'
}
const kai: User = {
    name: '카이',
    email: 'test@test.com',
    adress: {
        city: '부산'
    }
}

console.log(luna.adress?.city);
console.log(kai.adress?.city);

console.log(luna.email ?? '없음');

const count = 0

console.log(count || 10, count ?? 10);


let selected: string | null = null
selected='김밥'

function getLength(text: string | null): number {
    if (text == null) return 0
    return text.length
}

console.log(getLength(selected));

const menus=['김밥','라면','떡볶이']
const found=menus.find((m)=>m=='떡볶이')
console.log(found?.length ?? 0);
