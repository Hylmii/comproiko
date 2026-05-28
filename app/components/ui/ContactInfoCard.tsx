import type { ContactInfo } from '../../types';

interface ContactInfoCardProps {
  info: ContactInfo;
}

/**
 * Card displaying a piece of contact information (email, phone, address).
 */
export default function ContactInfoCard({ info }: ContactInfoCardProps) {
  return (
    <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-6 sm:p-8">
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 uppercase tracking-wider">
        {info.title}
      </h3>
      <p className="text-zinc-400 text-sm sm:text-base">{info.content}</p>
    </div>
  );
}
