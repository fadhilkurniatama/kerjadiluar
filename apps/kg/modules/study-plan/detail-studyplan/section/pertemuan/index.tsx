import { Disclosure } from '@headlessui/react'
import React from 'react'
import { RiArrowUpSLine } from 'react-icons/ri'

const PertemuanSection = () => {
  return (
    <div><Disclosure>
    {({ open }) => (
      <>
        <Disclosure.Button className="flex w-full justify-between rounded-t-lg bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
          <span>Tujuan</span>
          <RiArrowUpSLine
            className={`${
              open ? 'rotate-180 transform' : ''
            } h-5 w-5 text-primary-800`}
          />
        </Disclosure.Button>
        <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
          awdawdawd
        </Disclosure.Panel>
      </>
    )}
  </Disclosure>
  <Disclosure>
    {({ open }) => (
      <>
        <Disclosure.Button className="flex w-full justify-between bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
          <span>Output (Portofolio Penugasan)</span>
          <RiArrowUpSLine
            className={`${
              open ? 'rotate-180 transform' : ''
            } h-5 w-5 text-primary-800`}
          />
        </Disclosure.Button>
        <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
          No.
        </Disclosure.Panel>
      </>
    )}
  </Disclosure>
  <Disclosure>
    {({ open }) => (
      <>
        <Disclosure.Button
          className={`flex w-full justify-between ${
            open ? 'rounded-none' : 'rounded-b-lg'
          } bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200`}
        >
          <span>Kriteria Kelulusan</span>
          <RiArrowUpSLine
            className={`${
              open ? 'rotate-180 transform' : ''
            } h-5 w-5 text-primary-800`}
          />
        </Disclosure.Button>
        <Disclosure.Panel className="px-4 pb-2 pt-4 rounded-b-lg text-sm text-gray-500 border border-primary-200">
          No.
        </Disclosure.Panel>
      </>
    )}
  </Disclosure></div>
  )
}

export default PertemuanSection