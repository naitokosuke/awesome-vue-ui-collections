import type { SocialProvider } from './types';
import IconLogosGoogle from '~icons/logos/google-icon';
import IconLogosMicrosoft from '~icons/logos/microsoft-icon';
import IconLogosTwitter from '~icons/logos/twitter';
import IconSimpleApple from '~icons/simple-icons/apple';
import IconSimpleGithub from '~icons/simple-icons/github';

export function useAuthModal() {
  const socialProviders: SocialProvider[] = [
    { icon: IconLogosGoogle, label: 'Google' },
    { icon: IconSimpleApple, label: 'Apple' },
    { icon: IconLogosMicrosoft, label: 'Microsoft' },
    { icon: IconSimpleGithub, label: 'Github' },
    { icon: IconLogosTwitter, label: 'Twitter' },
  ];

  function staggeredEntry(index: number) {
    return {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: 0.1 + index * 0.05 },
    };
  }

  return { socialProviders, staggeredEntry };
}
