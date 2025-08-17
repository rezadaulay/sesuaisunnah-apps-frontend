export function serializeErrorMessage (error: unknown) {
    console.log(error)
  if (error && typeof error === 'object' && 'response' in error) {
    const errorResponse = error as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } }
    if (errorResponse.response?.data?.errors !== undefined) {
      const validationMessages = errorResponse.response.data.errors
      if (typeof validationMessages === 'string') {
        return validationMessages
      } else if (validationMessages && Object.keys(validationMessages).length) {
        let errorMessages = '<ul>'
        for (const key in validationMessages) {
          if (validationMessages[key] && Array.isArray(validationMessages[key])) {
            errorMessages = errorMessages + '<li>' + validationMessages[key][0] + '</li>'
          }
        }
        errorMessages = errorMessages + '</ul>'
        return errorMessages
      } else {
        return errorResponse.response.data
      }
    } else if (typeof errorResponse.response?.data?.message !== 'undefined') {
      return errorResponse.response.data.message === 'The user credentials were incorrect.' || errorResponse.response.data.message === 'Client authentication failed' ? 'Kombinasi email/username & password salah' : errorResponse.response.data.message
    } else if (typeof errorResponse.response?.data !== 'undefined') {
      return errorResponse.response.data
    }
  } else if (error instanceof Error) {
    return error.message
  } else if (typeof error === 'string') {
    return error
  } else {
    return 'ada yang salah, silahkan coba kembali.'
  }
}

export function formatPrice (value: number | bigint) {
  return new Intl.NumberFormat('id-ID').format(value) 
}

export function capitalizeFirstLetter (val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

export function formatDateTime (date: Date) {
  // Format tanggal
  const tanggal = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta'
  }).format(date);

  // Format jam
  const jam = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    // second: '2-digit',
    timeZone: 'Asia/Jakarta',
    timeZoneName: 'short'
  }).format(date);

  // Gabungkan tanpa "pukul"
  return `${tanggal}, ${jam}`;
}