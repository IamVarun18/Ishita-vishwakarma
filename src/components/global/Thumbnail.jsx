const url = (id, size) => `https://img.youtube.com/vi/${id}/${size}.jpg`

// YouTube cover image. `sizes` tells the browser how wide it is shown, so phones get a small file.
const Thumbnail = ({ id, sizes, className = '' }) => (
  <img
    src={url(id, 'sddefault')}
    srcSet={`${url(id, 'mqdefault')} 320w, ${url(id, 'sddefault')} 640w, ${url(id, 'maxresdefault')} 1280w`}
    sizes={sizes}
    alt=''
    loading='lazy'
    className={`w-full aspect-video object-cover ${className}`}
  />
)

export default Thumbnail
