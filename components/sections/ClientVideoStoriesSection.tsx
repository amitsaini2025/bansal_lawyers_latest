import { ClientYoutubeStoryEmbed } from "@/components/sections/ClientYoutubeStoryEmbed";
import { Container } from "@/components/ui";
import { bansalClientVideoStories } from "@/lib/bansal-client-video-stories";
import {
  bansalLawyersYouTubeChannelUrl,
  getBansalLawyersLatestYoutubeVideoIds,
} from "@/lib/bansal-lawyers-youtube-channel";

export async function ClientVideoStoriesSection() {
  const latestVideoIds = await getBansalLawyersLatestYoutubeVideoIds(bansalClientVideoStories.length);

  return (
    <section className="client-video-stories-section" id="client-stories" aria-labelledby="client-stories-heading">
      <Container>
        <header className="client-video-stories-section__header">
          <p className="client-video-stories-section__eyebrow">Client Stories</p>
          <h2 id="client-stories-heading">Real Experiences With Bansal Lawyers</h2>
          <p className="client-video-stories-section__intro">
            Every legal matter has its own story. Watch our clients share their experiences and learn about their
            journey with the Bansal Lawyers team.
          </p>
        </header>

        <div className="client-video-stories-grid">
          {bansalClientVideoStories.map((story, index) => (
            <article key={story.name} className="client-video-stories-card">
              <ClientYoutubeStoryEmbed
                videoId={latestVideoIds[index]}
                title={`${story.name} — client story`}
              />
            </article>
          ))}
        </div>

        <p className="client-video-stories-section__footer">
          <a
            href={bansalLawyersYouTubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="client-video-stories-section__cta"
          >
            View all client stories
            <span className="client-video-stories-section__cta-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </p>
      </Container>
    </section>
  );
}