export default function share() {
  if (navigator.share) {
    navigator.share({ title: document.title, url: location.href }).catch(() => {});
  } else {
    navigator.clipboard
      ?.writeText(location.href)
      .then(() => alert('Link copiado.'))
      .catch(() => {});
  }
}
