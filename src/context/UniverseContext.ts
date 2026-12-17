import { useLocation, useNavigate } from 'react-router';
import { useReducedMotion } from 'framer-motion';
import { hashForModule, moduleFromHash, type ModuleId } from '@/data/portfolio';

/** The URL owns navigation. Switching chapters keeps one back step to the hub. */
export function useUniverse() {
  const { hash, state } = useLocation();
  const navigate = useNavigate();
  const activeModule = moduleFromHash(hash);
  const reducedMotion = useReducedMotion();

  function openModule(id: ModuleId, origin?: 'orbit') {
    if (id === activeModule) return;
    navigate(hashForModule(id), {
      replace: !!activeModule,
      state: {
        fromHub: !activeModule || state?.fromHub === true,
        orbitOrigin: activeModule ? state?.orbitOrigin : origin === 'orbit' ? id : null,
      },
    });
  }

  function closeModule() {
    if (!activeModule) return;
    if (state?.fromHub) navigate(-1);
    else navigate(hashForModule(null), { replace: true });
  }

  return { activeModule, reducedMotion, openModule, closeModule };
}
