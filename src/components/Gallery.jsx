import Photo from './Photo.jsx';

const photos = [
  { name: 'Noodles', src: 'images/gallery/noodles.webp', span: 'col-span-2 row-span-2' },
  { name: 'Paneer Curry', src: 'images/gallery/paneer-curry.webp', span: '' },
  { name: 'Rumali Roti', src: 'images/gallery/rumali-roti.webp', span: '' },
  { name: 'Chicken 65', src: 'images/gallery/chicken-65.webp', span: 'col-span-2' },
  { name: 'Kebabs', src: 'images/gallery/kebabs.webp', span: 'col-span-2' },
  { name: 'Manchuria', src: 'images/gallery/manchuria.webp', span: 'col-span-2' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="pb-20 lg:pb-28">
      <div className="container-page">
        <h2 className="section-title">From Our Kitchen to Your Table</h2>
        <ul className="mt-10 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {photos.map(({ name, src, span }) => (
            <li key={name} className={span}>
              <figure className="group relative h-full overflow-hidden rounded-card">
                <Photo
                  src={src}
                  alt={name}
                  className="h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-sm font-semibold transition-colors duration-300 group-hover:bg-brand">
                  {name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
