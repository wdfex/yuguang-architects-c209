const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const links = document.getElementById('links');
const form = document.getElementById('form');
const note = document.getElementById('note');

/* 顶栏滚动状态 */
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* 移动端菜单 */
burger.addEventListener('click', () => {
  links.classList.toggle('open');
  burger.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    links.classList.remove('open');
    burger.classList.remove('open');
  });
});

/* 滚动渐显 */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* 数字滚动 */
document.querySelectorAll('.stats strong').forEach(el => {
  const target = parseInt(el.textContent, 10);
  el.textContent = '0';
  const ob = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    ob.disconnect();
    const step = Math.max(1, Math.round(target / 22));
    let n = 0;
    const timer = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(timer); }
      el.textContent = n;
    }, 38);
  }, { threshold: 0.6 });
  ob.observe(el);
});

/* 表单 */
form.addEventListener('submit', e => {
  e.preventDefault();
  note.textContent = '✓ 已收到，我们会在三个工作日内回信。';
  form.reset();
});