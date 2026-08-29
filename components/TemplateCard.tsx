'use client';
import Link from 'next/link';
import { ArrowUpRight, Move3D } from 'lucide-react';
import { motion } from 'framer-motion';
import { IndustryData } from '@/lib/types';
import ThreeScene from './three/Scene';
export default function TemplateCard({item,index}:{item:IndustryData;index:number}){return <Link href={`/${item.slug}`} className={index===0?'lg:col-span-2':''}><motion.article whileHover={{y:-8}} transition={{duration:.45,ease:[.22,1,.36,1]}} className="template-card group"><div className="template-scene"><ThreeScene type={item.slug} preview/><div className="scene-overlay"/></div><div className="template-content"><div><div className="eyebrow">0{index+1} · {item.descriptor}</div><h2 className="serif template-title">{item.brand}</h2></div><div className="flex items-end justify-between gap-6"><p>{item.description}</p><span className="round-arrow"><ArrowUpRight size={18}/></span></div><div className="template-hint"><Move3D size={13}/> Interactive 3D · View template</div></div></motion.article></Link>}
