import Image from 'next/image';
import { props } from '@/utils/loandata';
import { useTheme } from 'next-themes';
export default function LoanList({ bg, border, icon, text1, text2 }: props) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      style={{ backgroundColor: isDark ? undefined : bg, borderColor: isDark ? undefined : border }}
      className="flex bg-card text-foreground flex-col gap-8 p-2 rounded-xl border border-border"
    >
      <Image src={icon} alt="ico" width={30} height={30} />
      <div>
        <h1 className="font-poppins font-semibold text-[16px]">{text1}</h1>
        <p className="font-poppins text-[12px] text-foreground">{text2}</p>
      </div>
    </div>
  );
}