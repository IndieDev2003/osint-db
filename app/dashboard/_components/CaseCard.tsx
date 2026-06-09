import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TestContextAssert } from "node:test";

type TCaseCard = {
    cardName: string;
    cardContent: string;
}
function CaseCard({cardName}:TCaseCard) {
  return (
      <Card className="min-w-xs max-w-xs rounded-lg">
          <CardHeader>
              <CardTitle>{cardName}</CardTitle>
          </CardHeader>
          <CardContent>
              
          </CardContent>
    </Card>
  )
}

export default CaseCard