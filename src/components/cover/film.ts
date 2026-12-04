/**
 * Which master of the hero film a banner takes. Shared by the poster <picture> (Cover, a Server
 * Component) and the film itself (HeroVideo, a Client Component), so the poster and the film
 * always use the same crop and the film never jumps when it fades in.
 *
 * Below 480px the banner is portrait (about 4:5, sized by its copy), so it takes the portrait
 * master; from 480px the banner is landscape (3:2 and wider) and takes the landscape master.
 * Kept out of the "use client" module: a Server Component cannot read a plain value exported
 * from a client module.
 */
export const FILM_PORTRAIT_QUERY = "(max-width: 479.98px)";
