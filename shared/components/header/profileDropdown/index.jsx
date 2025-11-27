import React from 'react'
import { MenuItem, MenuItems } from '@headlessui/react'
import MyImage from '@/shared/ui/myImage'
import NoProfile from '@/assets/images/no-profile.svg'
import IconACSetting from '@/shared/icon/acSetting'
import Link from 'next/link'
import IconSubscription from '@/shared/icon/subscription'
import IconKey from '@/shared/icon/key'
import IconLogout from '@/shared/icon/logout'
import useModal from '@/shared/components/modalProvider/useModal'
import LogoutModal from '../../logoutModal'
import ChangePassword from '../../changePasswordModal'
import UpgradePremium from '../../myProfile/upgradePremiumModal'
import { useUserData } from '@/shared/hooks/useUserData'
import { getImageUrl } from '@/shared/utils'

function ProfileDropdown() {
  const { openModal } = useModal()
  const { userData } = useUserData()
  function handleLogout() {
    openModal(LogoutModal)
  }
  function handleChangePassword() {
    openModal(ChangePassword)
  }
  function handleUpgrade() {
    openModal(UpgradePremium)
  }

  const menuLinks = [
    {
      href: '/profile',
      icon: <span className='w-5 h-5 block text-sky'><IconACSetting /></span>,
      label: 'Account Settings'
    },
    {
      onClick: () => handleUpgrade(),
      icon: <span className='w-5 h-5 block text-[#FFB743]'><IconSubscription /></span>,
      label: 'Manage Subscription'
    },
    {
      onClick: () => handleChangePassword(),
      icon: <span className='w-5 h-5 block text-white bg-[#DC2626] rounded-full p-1'><IconKey /></span>,
      label: 'Change Password'
    }
  ]
  return (
    <MenuItems anchor="bottom" className='z-50 bg-neutral-100 rounded-xl focus-within:outline-none focus:outline-none w-[263px] mxs:w-[220px]'>
      <MenuItem>
        <div className='p-5 mxs:p-3 flex items-center gap-3 border-b border-neutral-200'>
          <MyImage src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : NoProfile} width={40} height={40} alt={userData?.user?.sName || 'User'}
          className='w-10 h-10 mxs:w-7 mxs:h-7 rounded-full flex-shrink-0 object-cover' />
          <div>
            <p className='text-sm mxs:text-xs font-bold text-white'>{userData?.user?.sName}</p>
            {/* <p className='text-sm mxs:text-xs text-neutral-800 mt-1 break-words'>{userData?.user?.sEmail}</p> */}
          </div>
        </div>
      </MenuItem>
      <div className='p-3 mxs:p-1'>
        {menuLinks.map((item, idx) => (
          <MenuItem key={idx}>
            {item.onClick ? (
              <button
                onClick={item.onClick}
                className="flex items-center px-3 py-2 gap-2 text-sm mxs:text-xs font-medium text-neutral-950 hover:bg-neutral-200 transition-colors rounded-lg mb-3 mxs:mb-1 last:mb-0 w-full"
              >
                {item.icon}{item.label}
              </button>
            ) : (
              <Link
                className="flex items-center px-3 py-2 gap-2 text-sm mxs:text-xs font-medium text-neutral-950 hover:bg-neutral-200 transition-colors rounded-lg mb-3 mxs:mb-1 last:mb-0"
                href={item.href}
              >
                {item.icon}{item.label}
              </Link>
            )}
          </MenuItem>
        ))}
      </div>
      <div className='p-3 border-t border-neutral-200'>
        <MenuItem>
          <button onClick={handleLogout} className="flex items-center px-3 py-2 gap-2 text-sm mxs:text-xs font-medium text-neutral-950 hover:bg-neutral-200 transition-colors rounded-lg mb-3 last:mb-0 w-full">
            <span className='w-4 h-4 block text-[#DC2626]'><IconLogout /></span>Log Out
          </button>
        </MenuItem>
      </div>
    </MenuItems>
  )
}

export default ProfileDropdown
