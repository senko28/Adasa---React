const dateFormatter = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function formatDate(date) {
  return dateFormatter.format(new Date(date))
}

export default formatDate
