// Sổ tay: các thẻ cây đã sưu tầm
import { tao, taiJson, loiThoai, nutLoa } from './chung.js';
import { lay } from '../loi/luu-tru.js';

export async function manSoTay() {
  const the = (await Promise.all(lay().the.map(id => taiJson(`noi-dung/cay/${id}.json`).catch(() => null)))).filter(Boolean);
  return tao('div', {}, tao('h1', {}, 'Sổ tay thẻ cây'),
    the.length
      ? tao('ul', { class: 'ds-the' }, the.map(c => tao('li', { class: 'the the-cay' },
        tao('img', { src: `tranh/cay/${c.id}.svg`, alt: c.moTa }),
        tao('h2', {}, c.ten),
        tao('p', {}, tao('strong', {}, 'Nơi sống: '), c.noiSong),
        tao('p', {}, tao('strong', {}, 'Bất ngờ: '), c.batNgo),
        nutLoa(`${c.ten}. Nơi sống: ${c.noiSong} ${c.batNgo}`))))
      : loiThoai('dom', 'Đốm', 'Chưa có thẻ nào. Mình sẽ soi đường cho bạn đi tìm.'));
}
