// MGNREGA Description Component
import { FileText, ExternalLink, Database, Shield } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const MGNREGADescription = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      {/* MGNREGA Act Description */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-semibold">About MGNREGA</h3>
        </div>
        
        <div className="space-y-4 text-sm leading-relaxed">
          <p className="font-medium text-foreground">
            <strong>Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)</strong>
          </p>
          
          <p className="text-muted-foreground">
            An Act to provide for the enhancement of livelihood security of the households in rural areas of the country by providing at least one hundred days of guaranteed wage employment in every financial year to every household whose adult members volunteer to do unskilled manual work and for matters connected therewith or incidental thereto.
          </p>
          
          <div className="bg-primary/5 rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-2">Key Features:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>100 days of guaranteed wage employment per household per year</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Unskilled manual work for rural households</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Enhancement of livelihood security in rural areas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Creation of durable assets for rural development</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Data Source Information */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Database className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">Data Source & Policy</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Released Under:</h4>
              <p className="text-sm text-muted-foreground mb-2">
                National Data Sharing and Accessibility Policy (NDSAP)
              </p>
              <a 
                href="https://www.data.gov.in/sites/default/files/NDSAP.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                <ExternalLink className="h-3 w-3" />
                View NDSAP Policy Document
              </a>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Database className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Domain:</h4>
              <p className="text-sm text-muted-foreground">
                Open Government Data (OGD) Platform India
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-orange-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Data Provider:</h4>
              <p className="text-sm text-muted-foreground">
                Government of India - Ministry of Rural Development
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Quality & Transparency */}
      <div className="metric-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-semibold">Data Transparency</h3>
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Open Data:</strong> All data is publicly available under the Open Government Data (OGD) initiative
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Real-time Updates:</strong> Data is updated monthly with the latest performance metrics
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Transparent Reporting:</strong> All metrics are calculated using official government data
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Accountability:</strong> Data helps citizens hold local administration accountable
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MGNREGADescription;
