const support = document.querySelector('.support')
const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)
const repo = location.pathname.split('/')[1]
if (support && owner && /^[\w-]+$/.test(repo)) {
  support.href = 'https://github.com/' + owner[1] + '/' + repo + '/issues'
}
