import { Seller } from "@/app/typesAndInterfaces/whereToFindUsTypes";
import Link from "next/link";
import { motion } from "framer-motion"
import { delayedFadeInAnimationVariants, slideIn } from "@/app/data/ui";
import Image from "next/image";

export const PremiumSeller = ({ seller }: { seller: Seller }) => {
    return (
        <div className="my-6">
            <div className="mx-auto max-w-[1440px] p-4">
                <motion.h3 className="text-xl font-semibold my-4"
                    {...slideIn({ delay: 1.2 })}
                >{seller.title}</motion.h3>
                <Link href={seller.link} target="_blank" className="text-blue-600 underline italic">
                    Find them online here!
                </Link>
            </div>
            <div className="w-full">
                <div className="flex flex-col md:flex-row gap-4 mt-2 md:gap-8 justify-center px-4 md:pt-6 md:pb-8 mx-auto">
                    {seller.images.map((image, index) => (
                        <motion.div className=""
                            key={index}
                            variants={delayedFadeInAnimationVariants}
                            initial="initial"
                            whileInView={"animate"}
                            custom={index}
                            viewport={{ once: true }}
                        >

                            <Image key={index} src={image} alt={seller.title} className="rounded-lg object-contain max-w-[450px] md:max-w-[500px] w-full mx-auto md:h-[400px] lg:max-w:[600px] lg:h-[500px] shadow-lg"
                                width={0}
                                height={0}
                                style={{}}
                                sizes="100vw"
                            />

                        </motion.div>

                    ))}
                </div>
            </div>
            <div className="mx-auto max-w-[1440px] p-4">
                {seller.locations.map((location) => (
                    <motion.div key={location.address} className="mt-4"
                        {...slideIn({ delay: 1.2, once: true })}
                    >
                        <p className="font-semibold text-[1.1rem] mb-2">Address: {location.address}</p>
                        <Link href={location.googleMapsLink} target="_blank" className="text-blue-600 underline">
                            View on Google Maps
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export const SupplyToSeller = ({ sellers }: { sellers: Seller[] }) => {
    return (
        <div className="mb-6 px-4 pt-6 md:pt-0 flex flex-col justify-center">
            {sellers.map((seller) => (
                <div key={seller.title} className="mb-10 border-b border-slate-500 pb-4 last:border-none">
                    <div className="md:flex flex-row-reverse gap-6 justify-center items-center mx-auto">
                        <div className="">
                            <motion.h3 className="text-xl font-semibold mb-4"
                                {...slideIn({ once: true })}

                            >{seller.title}</motion.h3>
                            <Link href={seller.link} target="_blank" className="text-blue-600 underline italic">
                                Find them online here!
                            </Link>
                        </div>
                        <div className="flex gap-4 overflow-x-auto mt-2 rounded-xl justify-center">
                            {seller.images.map((image, index) => (
                                <motion.div
                                    key={index}
                                    variants={delayedFadeInAnimationVariants}
                                    initial="initial"
                                    whileInView={"animate"}
                                    custom={index}
                                    viewport={{ once: true }}
                                    className="rounded-lg"
                                >
                                    <Image src={image} alt={seller.title} className=" object-contain max-w-[450px] md:max-w-[500px] w-full md:h-[400px] shadow-lg" 
                                      width={0} 
                                      height={0}
                                      style={{}}
                                      sizes="100vw"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <motion.h4 className="text-lg font-semibold mt-8 md:mt-2 underline"
                            {...slideIn({ delay: 1.2, once: true })}

                        >Locations:</motion.h4>
                        <div>
                            {seller.locations.map((location) => (
                                <div key={location.address} className="mt-4">
                                    <p className="font-semibold">Address: {location.address}</p>
                                    <Link href={location.googleMapsLink} target="_blank" className="text-blue-600 underline">
                                        View on Google Maps
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};