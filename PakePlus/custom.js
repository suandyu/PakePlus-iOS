window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
}

window.open = function (url, target, features) {
    console.log('open', url, target, features)
    location.href = url
}

document.addEventListener('click', hookClick, { capture: true })

// 解决安卓打包后不支持通知的问题
(function () {
    if (typeof window.Notification === 'undefined') {
        function MyNotification(title, options) {
            options = options || {};
            this.onclick = null;
            this.onclose = null;
            this.close = function () {};
            var msg = (title || '收到新消息') + (options.body ? '\n' + options.body : '');
            if (navigator.vibrate) {
                navigator.vibrate([200, 100, 200]);
            }
            setTimeout(function () {
                alert(msg);
            }, 0);
        }
        MyNotification.permission = 'granted';
        MyNotification.requestPermission = function (callback) {
            if (typeof callback === 'function') callback('granted');
            return Promise.resolve('granted');
        };
        window.Notification = MyNotification;
    }
})();