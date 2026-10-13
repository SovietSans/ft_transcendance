const apiUrl = new URL(window.location.href)
apiUrl.protocol = 'https:'
apiUrl.port = '9443'

export const API_URL = apiUrl.origin
