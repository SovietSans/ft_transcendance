const apiUrl = new URL(window.location.href)
apiUrl.protocol = 'https:'
apiUrl.port = '9443'

export const API_URL = apiUrl.origin

const frontUrl = new URL(window.location.href)
frontUrl.protocol = 'https:'
frontUrl.port = '8443'

export const FRONT_URL = frontUrl.origin
