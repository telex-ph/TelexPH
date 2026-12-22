// Popular posts section
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const POSTS = [
  { label: "Consultation", title: "Book a Free Consultation", image: "/images/post1.webp", href: "https://hiretelex.com/scale-with-telex", external: true },
  { label: "Services", title: "Learn About Our Services", image: "/images/post2.webp", href: "/services" },
  { label: "Testimonials", title: "Discover Client Testimonials", image: "/images/post3.webp", href: "/services#service-testimonials" },
  { label: "About", title: "Get to Know TelexPH", image: "/images/post4.webp", href: "/about" }
];

const PostCard = ({ post, index }) => <motion.div
    className="h-full"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, delay: index * 0.08 }}
  >
    <Link
    href={post.href}
    {...post.external ? { target: "_blank", rel: "noopener noreferrer" } : {}}
    className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] transition-shadow duration-300 hover:border-[#910000]/30 hover:shadow-[0_18px_36px_-14px_rgba(145,0,0,0.4)]"
  >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
        <Image
    src={post.image}
    alt={post.title}
    fill
    sizes="(min-width: 1024px) 280px, 50vw"
    className="object-cover transition-transform duration-700 group-hover:scale-105"
  />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#910000] backdrop-blur sm:text-[11px]">
          {post.label}
        </span>
      </div>
      <div className="flex flex-1 items-end justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5">
        <h3 className="font-poppins-black text-sm leading-snug text-gray-900 sm:text-base">{post.title}</h3>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#910000]/10 text-[#910000] transition-colors duration-300 group-hover:bg-[#910000] group-hover:text-white sm:h-9 sm:w-9">
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>
    </Link>
  </motion.div>;

const PopularPosts = () => {
  return <section className="relative px-4 pb-20 pt-4 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="relative mb-10 text-left sm:mb-14 md:text-center"
  >
          <p
    className="font-open-sans-bold relative inline-block max-md:before:hidden max-md:after:hidden text-sm font-semibold uppercase tracking-widest text-[#910000]
                            before:content-[''] before:absolute before:top-1/2 before:-left-8 before:h-px before:w-6 before:bg-[#910000]
                            after:content-[''] after:absolute after:top-1/2 after:-right-8 after:h-px after:w-6 after:bg-[#910000]"
  >
            Popular Posts
          </p>
          <h2 className="font-poppins-black mt-2 text-4xl tracking-tight text-gray-900 md:text-5xl">Where to Start</h2>
          <motion.span
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.3 }}
    className="mx-0 md:mx-auto mt-4 block h-1 w-20 origin-left md:origin-center rounded-full bg-gradient-to-r from-[#c40000] to-[#6f0000]"
  />
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {POSTS.map((post, i) => <PostCard key={post.title} post={post} index={i} />)}
        </div>
      </div>
    </section>;
};
var stdin_default = PopularPosts;
export {
  stdin_default as default
};
