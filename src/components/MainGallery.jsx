import 'photoswipe/dist/photoswipe.css';
import { Gallery, Item } from 'react-photoswipe-gallery';

export default function MainGallery() {
    const IMAGE_FOLDER = '../assets/prodPhotos/'
    const imageModules = import.meta.glob(`../assets/prodPhotos/*.{png,jpg,jpeg,webp,svg}`, {
        eager: true,
        query: '?url',
        import: 'default',
    });

        // Convert the returned object into a clean array of URLs
    const imageUrls = Object.values(imageModules);
    const imageMap = imageUrls.map((src, index) => 
        <> </>

    );

    return (
    <Gallery>
        <Item
        original="https://placehold.co/1024x768/orange/black?text=img1"
        thumbnail="https://placehold.co/80x60/orange/black?text=img1"
        width="1024"
        height="768"
        >
        {({ ref, open }) => (
            <img ref={ref} onClick={open} src="https://placehold.co/80x60/orange/black?text=img1" />
        )}
        </Item>
        <Item
        original="https://placehold.co/1024x768/blue/white?text=img2"
        thumbnail="https://placehold.co/80x60/blue/white?text=img2"
        width="1024"
        height="768"
        >
        {({ ref, open }) => (
            <img ref={ref} onClick={open} src="https://placehold.co/80x60/blue/white?text=img2" />
        )}
        </Item>


    </Gallery>
    );
    
}