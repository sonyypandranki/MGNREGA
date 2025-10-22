# Our Voice, Our Rights - MGNREGA Dashboard

A production-ready, accessible web application that makes MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) performance data transparent and understandable for all citizens, especially those in rural India with varying levels of digital literacy.

## 🌟 Key Features

### 🎯 **Accessibility for Low-Literacy Users**
- **Visual Indicators**: Color-coded performance badges (अच्छा/Good, औसत/Average, कम/Poor)
- **Simple Language**: Clear, jargon-free descriptions in both Hindi and English
- **Large, Readable Text**: High contrast colors and large fonts for easy reading
- **Visual Charts**: Simple bar charts instead of complex graphs
- **Progress Bars**: Visual representation of percentages and utilization rates

### 🌐 **Multilingual Support**
- **Hindi & English**: Complete translation support
- **Language Switcher**: Easy toggle between languages
- **Cultural Adaptation**: Numbers formatted in Indian style (Lakhs, Crores)
- **RTL Support**: Ready for right-to-left languages

### 📱 **Progressive Web App (PWA)**
- **Offline Capability**: Works without internet connection
- **Installable**: Can be installed on mobile devices
- **Service Worker**: Intelligent caching and background sync
- **Push Notifications**: Alerts for new data and updates
- **Responsive Design**: Works on all screen sizes

### 🔄 **Production-Ready Architecture**
- **Data Caching**: 30-minute cache with background refresh
- **API Fallback**: Multiple data sources with automatic failover
- **Error Handling**: Graceful degradation and user-friendly error messages
- **Performance Monitoring**: Built-in retry logic and timeout handling
- **Scalable**: Designed to handle millions of users

### 📊 **Data Visualization**
- **Simple Charts**: Easy-to-understand bar charts
- **Historical Trends**: 12-month performance tracking
- **District Comparison**: Ranking and comparison with other districts
- **Performance Insights**: Clear explanations of what the data means

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rural-pulse-dash
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
npm run dev
```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 🏗️ Architecture

### **Frontend Stack**
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for accessible components
- **React Query** for data fetching and caching
- **React Router** for navigation

### **Data Layer**
- **MGNREGA Service**: Centralized data management
- **Caching Strategy**: 30-minute cache with background refresh
- **Fallback APIs**: Multiple data sources for reliability
- **Offline Support**: Service worker with intelligent caching

### **Accessibility Features**
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **High Contrast**: WCAG compliant color schemes
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper heading structure and landmarks

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── AccessibleMetricCard.tsx  # Accessible data cards
│   ├── DistrictSelector.tsx      # Location selection
│   ├── DashboardView.tsx         # Main dashboard
│   ├── SimpleChart.tsx           # Data visualization
│   ├── DistrictComparison.tsx    # Comparison features
│   └── LanguageSwitcher.tsx      # Language toggle
├── contexts/            # React contexts
│   └── LanguageContext.tsx       # Multilingual support
├── hooks/               # Custom hooks
│   └── useMGNREGAData.ts         # Data management
├── i18n/                # Internationalization
│   └── translations.ts           # Hindi/English translations
├── services/            # API services
│   └── mgnregaApi.ts            # Data fetching and caching
└── pages/               # Page components
    ├── Index.tsx                # Home page
    └── NotFound.tsx             # 404 page
```

## 🎨 Design Principles

### **For Low-Literacy Users**
1. **Visual Over Text**: Icons and colors over complex text
2. **Simple Language**: Avoid technical jargon
3. **Clear Hierarchy**: Important information stands out
4. **Consistent Patterns**: Same interaction patterns throughout
5. **Error Prevention**: Clear validation and helpful messages

### **For Production Scale**
1. **Performance First**: Optimized for slow connections
2. **Offline Capable**: Works without internet
3. **Mobile First**: Designed for mobile devices
4. **Accessible**: WCAG 2.1 AA compliant
5. **Maintainable**: Clean, documented code

## 🔧 Configuration

### **Environment Variables**
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://api.data.gov.in
VITE_FALLBACK_API_URL=https://backup-api.example.com
VITE_CACHE_DURATION=1800000
```

### **Service Worker**
The app includes a service worker for offline functionality. It's automatically registered and handles:
- Static file caching
- API response caching
- Background sync
- Push notifications

## 📊 Data Sources

### **Primary API**
- **data.gov.in**: Official MGNREGA data
- **Real-time**: Monthly performance metrics
- **Comprehensive**: All districts and states

### **Fallback APIs**
- **Backup Service**: Alternative data source
- **Cached Data**: Offline data when APIs fail
- **Mock Data**: Development and testing

## 🌍 Internationalization

### **Supported Languages**
- **English**: Primary language
- **Hindi**: Complete translation
- **Extensible**: Easy to add more languages

### **Adding New Languages**
1. Add language code to `translations.ts`
2. Add language option to `LanguageSwitcher.tsx`
3. Update RTL support in `LanguageContext.tsx`

## 🚀 Deployment

### **Static Hosting**
The app can be deployed to any static hosting service:
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: `npm run build && gh-pages -d dist`

### **CDN Configuration**
- Enable gzip compression
- Set appropriate cache headers
- Configure service worker caching

## 📱 PWA Features

### **Installation**
Users can install the app on their devices:
- **Mobile**: Add to home screen
- **Desktop**: Install from browser
- **Offline**: Works without internet

### **Notifications**
- **Data Updates**: New data available
- **Performance Alerts**: Important changes
- **Maintenance**: Service updates

## 🔍 Testing

### **Manual Testing**
1. **Accessibility**: Test with screen readers
2. **Mobile**: Test on various devices
3. **Offline**: Test without internet
4. **Languages**: Test both Hindi and English

### **Automated Testing**
```bash
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
npm run lint        # Code quality
```

## 🤝 Contributing

### **Development Setup**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### **Code Standards**
- **TypeScript**: Strict type checking
- **ESLint**: Code quality rules
- **Prettier**: Code formatting
- **Accessibility**: WCAG compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Government of India** for making MGNREGA data available
- **data.gov.in** for the open data platform
- **Rural communities** for their feedback and needs
- **Open source community** for the amazing tools and libraries

## 📞 Support

For support, questions, or feedback:
- **Email**: support@ourvoiceourrights.in
- **GitHub Issues**: [Create an issue](https://github.com/your-repo/issues)
- **Documentation**: [Full documentation](https://docs.ourvoiceourrights.in)

---

**Made with ❤️ for the people of India**