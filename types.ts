export type IssueType = 'thread' | 'word' | 'none' | 'stories' | 'meeting';

export type IssueStatus = 
  | 'planning' 
  | 'upcoming' 
  | 'in-progress' 
  | 'review' 
  | 'scheduled' 
  | 'published' 
  | 'none';

export interface WorkflowTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface MonthSchedule {
  id: string;
  monthName: string;
  year: number;
  issueType: IssueType;
  issueEdition: string;
  contentFocus: string;
  sendDate: string;
  submissionDeadline: string;
  status: IssueStatus;
  tasks: WorkflowTask[];
  
  // Optional dynamic newsletter content fields
  newsletterHeroTitle1?: string;
  newsletterHeroTitle2?: string;
  newsletterIntroText?: string;
  
  prayerFocus1Title?: string;
  prayerFocus1Desc?: string;
  prayerFocus2Title?: string;
  prayerFocus2Desc?: string;
  prayerFocus3Title?: string;
  prayerFocus3Desc?: string;
  
  scriptureQuote?: string;
  scripturePassage?: string;
  scriptureDescr?: string;
  
  featStoryTitle?: string;
  featStoryDesc?: string;
  
  fieldVoiceQuote?: string;
  fieldVoiceAuthor?: string;
  fieldVoiceRegion?: string;
  
  update1Title?: string;
  update1Desc?: string;
  update2Title?: string;
  update2Desc?: string;
  
  celebrations?: string[];
}

export interface BrainstormIdea {
  id: string;
  text: string;
  category: string;
  createdAt: string;
}

export interface CalendarConfig {
  storyLink: string;
  notesForMayra: string;
  showInspirations: boolean;
}
