    const header = document.querySelector('.header');
    const hero = document.querySelector('#hero');

    const observer = new IntersectionObserver(
    ([entry]) => {
        if (!entry.isIntersecting) {
        header.classList.add('is-fixed');
        document.body.classList.add('header-fixed');
        } else {
        header.classList.remove('is-fixed');
        document.body.classList.remove('header-fixed');
        }
    },
    {
        threshold: 0,
        rootMargin: "-80px 0px 0px 0px"
    }
    );

    observer.observe(hero);