'use client'

import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '../../../../_components/Button'
import { Input } from '../../../../_components/Input'
import { Message } from '../../../../_components/Message'

import classes from './index.module.scss'

type FormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  address2: string
  city: string
  state: string
  postalCode: string
}

export const ShippingAddressForm: React.FC = () => {
  const [success, setSuccess] = React.useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
    reset,
  } = useForm<FormData>()

  useEffect(() => {
    const existingAddress = localStorage.getItem('shippingAddress')
    if (existingAddress) {
      const address = JSON.parse(existingAddress)
      reset(address)
    }
  }, [reset])

  const onSubmit = useCallback(
    async (data: FormData) => {
      localStorage.setItem('shippingAddress', JSON.stringify(data))
      setSuccess('Shipping address saved successfully.')
    },
    [],
  )

  return (
    <div className={classes.form}>
      <h3>Shipping Address</h3>
      <Message success={success} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          name="firstName"
          label="First Name"
          required
          register={register}
          error={errors.firstName}
        />
        <Input
          name="lastName"
          label="Last Name"
          required
          register={register}
          error={errors.lastName}
        />
        <Input
          name="email"
          label="Email"
          required
          register={register}
          error={errors.email}
          type="email"
        />
        <Input
          name="phone"
          label="Phone"
          required
          register={register}
          error={errors.phone}
        />
        <Input
          name="address"
          label="Address"
          required
          register={register}
          error={errors.address}
        />
        <Input
          name="address2"
          label="Address 2"
          register={register}
          error={errors.address2}
        />
        <Input
          name="city"
          label="City"
          required
          register={register}
          error={errors.city}
        />
        <Input
          name="state"
          label="State"
          required
          register={register}
          error={errors.state}
        />
        <Input
          name="postalCode"
          label="Postal Code"
          required
          register={register}
          error={errors.postalCode}
        />
        <Button
          type="submit"
          label={isLoading ? 'Saving...' : 'Save Address'}
          disabled={isLoading}
          appearance="primary"
        />
      </form>
    </div>
  )
}

export default ShippingAddressForm
