import Section from "@/components/ui/Section";
import EditorialBanner from "@/components/EditorialBanner";
import { campaigns } from "@/data/home";

/** The men's premium and ladies' fancy campaigns, stacked as editorial rows. */
const CampaignBanners = () => {
  return (
    <Section tone="white" aria-label="Featured collections">
      <div className="flex flex-col gap-16 md:gap-24">
        {campaigns.map((campaign) => (
          <EditorialBanner key={campaign.id} banner={campaign} />
        ))}
      </div>
    </Section>
  );
};

export default CampaignBanners;
