import { useLanguage } from '../context/LanguageContext.jsx';
import Photo from './Photo.jsx';

const photos = [
  { id: 'noodles', src: 'images/gallery/noodles.webp', span: 'col-span-2 row-span-2' },
  { id: 'paneerCurry', src: 'images/gallery/paneer-curry.webp', span: '' },
  { id: 'rumaliRoti', src: 'images/gallery/rumali-roti.webp', span: '' },
  { id: 'chicken65', src: 'images/gallery/chicken-65.webp', span: 'col-span-2' },
  { id: 'kebabs', src: 'images/gallery/kebabs.webp', span: 'col-span-2' },
  { id: 'manchuria', src: 'images/gallery/manchuria.webp', span: 'col-span-2' },
];

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="pb-20 lg:pb-28">
      <div className="container-page">
        <h2 className="section-title">{t.gallery.title}</h2>
        <ul className="mt-10 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {photos.map(({ id, src, span }) => (
            <li key={id} className={span}>
              <figure className="group relative h-full overflow-hidden rounded-card">
                <Photo
                  src={src}
                  alt={t.gallery.photos[id]}
                  className="h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-sm font-semibold transition-colors duration-300 group-hover:bg-brand">
                  {t.gallery.photos[id]}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
