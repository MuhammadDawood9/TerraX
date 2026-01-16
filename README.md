# TerraX

TerraX is a mobile application built with React Native and Expo.

## Getting Started

### Prerequisites

*   Node.js
*   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/MuhammadDawood9/TerraX.git
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Configuration:**
    To build the Android app, you must create a file named `local.properties` inside the `android/` folder and add your Mapbox token:
    ```properties
    MAPBOX_DOWNLOADS_TOKEN=your_secret_token_here
    ```

### Running the App

```bash
npx expo start
```