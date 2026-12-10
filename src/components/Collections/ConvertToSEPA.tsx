import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, FileCode, Download, Terminal, Copy, Check } from 'lucide-react';

export const ConvertToSEPA: React.FC = () => {
  const [searchId, setSearchId] = useState('');
  const [itemDetails, setItemDetails] = useState<any>(null);
  const [xmlContent, setXmlContent] = useState('');
  const [copied, setCopied] = useState(false);

  const handleLoad = () => {
    if (!searchId) return;
    setItemDetails({
      id: searchId,
      policy: 'POL-99281',
      amount: 150.00,
      iban: 'IE12 BOFI 9000 0112 2334 45',
      bic: 'BOFIIE2D',
      mandateId: 'MND-88291',
      debtorName: 'John Doe'
    });
    setXmlContent('');
  };

  const generateXml = () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.008.001.02">
  <CstmrDrctDbtInitn>
    <GrpHdr>
      <MsgId>MSG-${itemDetails.id}</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
      <NbOfTxs>1</NbOfTxs>
      <CtrlSum>${itemDetails.amount.toFixed(2)}</CtrlSum>
    </GrpHdr>
    <PmtInf>
      <PmtInfId>INF-${itemDetails.id}</PmtInfId>
      <PmtMtd>DD</PmtMtd>
      <DrctDbtTxInf>
        <PmtId>
          <EndToEndId>${itemDetails.id}</EndToEndId>
        </PmtId>
        <InstdAmt Ccy="EUR">${itemDetails.amount.toFixed(2)}</InstdAmt>
        <DrctDbtTx>
          <MndtRltdInf>
            <MndtId>${itemDetails.mandateId}</MndtId>
          </MndtRltdInf>
        </DrctDbtTx>
        <DbtrAcct>
          <Id>
            <IBAN>${itemDetails.iban.replace(/\s/g, '')}</IBAN>
          </Id>
        </DbtrAcct>
      </DrctDbtTxInf>
    </PmtInf>
  </CstmrDrctDbtInitn>
</Document>`;
    setXmlContent(xml);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(xmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card title="Convert to SEPA DD PAIN 008" subtitle="Generate ISO 20022 compliant XML for a collection item">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Enter Collection Item ID or paste JSON..." 
              className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={handleLoad}>Load Details</Button>
        </div>
      </Card>

      {itemDetails && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
          <Card title="Item Details" className="lg:col-span-1">
            <div className="space-y-4">
              <DetailRow label="ID" value={itemDetails.id} />
              <DetailRow label="Policy" value={itemDetails.policy} />
              <DetailRow label="Amount" value={`€${itemDetails.amount.toFixed(2)}`} />
              <DetailRow label="IBAN" value={itemDetails.iban} />
              <DetailRow label="BIC" value={itemDetails.bic} />
              <DetailRow label="Mandate" value={itemDetails.mandateId} />
              <DetailRow label="Debtor" value={itemDetails.debtorName} />
              <div className="pt-4">
                <Button variant="primary" className="w-full flex gap-2" onClick={generateXml}>
                  <FileCode className="w-4 h-4" /> Generate PAIN 008 XML
                </Button>
              </div>
            </div>
          </Card>

          <Card title="Generated XML" className="lg:col-span-2">
            {xmlContent ? (
              <div className="space-y-4">
                <div className="relative group">
                  <div className="absolute right-4 top-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={copyToClipboard} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
                      {copied ? <Check className="w-4 h-4 text-accent-lime" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="bg-[#1e1e1e] rounded-xl p-6 font-mono text-[10px] text-blue-300 overflow-x-auto h-[400px]">
                    <pre>{xmlContent}</pre>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" className="flex gap-2">
                    <Download className="w-4 h-4" /> Download XML File
                  </Button>
                </div>
              </div>
            ) : (
              <div className="h-[400px] border-2 border-dashed border-border-main rounded-xl flex flex-col items-center justify-center text-center opacity-30">
                <FileCode className="w-12 h-12 mb-4" />
                <p className="text-sm font-bold uppercase tracking-wider">Click Generate to see XML output</p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

const DetailRow: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center py-2 border-b border-border-main/50 last:border-0">
    <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</span>
    <span className="text-xs font-bold text-text-primary truncate ml-4">{value}</span>
  </div>
);
