import type {CaseFile,PublicFile} from '../../shared/case-types';
export const cases:CaseFile[]=[
 {id:1,title:'The Borrowed Moon',brief:'The little brass moon vanished from the observatory display. A damaged camera leaves four possible minutes for the removal. The display has a timestamp for the alert. The camera has no usable timestamp of its own. Which minute was the moon lifted?',
 options:['20:11','20:12','20:13','20:14'],
 sources:[{name:'The console operator',kind:'Clock check',fact:'At 20:10 by the hall clock, the console showed 20:12. It ran two minutes fast.'},{name:'The display controller',kind:'Sensor log',fact:'The console recorded an alert at 20:15. That is when it received the alert, not necessarily when the moon moved.'},{name:'The camera technician',kind:'Cross-check',fact:'The hall clock was accurate. The display waits exactly one minute after an object is lifted before it sends an alert.'}],
 hint:'Correct the console clock first. Then work back from the delayed alert.',answer:1,closing:'20:12. The 20:15 alert came from a clock running two minutes fast, so it arrived at 20:13 in real time. The display waited one minute, putting the lift at 20:12.',exclusions:[0,2,3]},
 {id:2,title:'The Last Coat',brief:'A numbered coat check tag fell into a drawer. The attendant can narrow the drop to one of four minutes. Which one?',
 options:['17:41','17:42','17:43','17:44'],
 sources:[{name:'Kiosk receipt',kind:'Timestamp',fact:'The last coat was checked in at exactly 17:42. The tag fell after that.'},{name:'Hall camera',kind:'Timestamp',fact:'At exactly 17:44 the drawer was locked. The tag was already inside when the lock clicked.'},{name:'Hardware check',kind:'Cross-check',fact:'Both clocks are correct. The only candidates are the exact minutes shown below.'}],
 hint:'Find the only exact time strictly between those two events.',answer:2,closing:'17:43. The drop happened after 17:42 and before 17:44. Only 17:43 fits both.',exclusions:[0,1,3]},
 {id:3,title:'The Silent Metronome',brief:'A music-room metronome stopped logging just as someone removed it. Its backup display counted elapsed minutes, not time of day. When was it lifted?',
 options:['14:06','14:07','14:08','14:09'],
 sources:[{name:'Rehearsal engineer',kind:'Start time',fact:'I reset the backup stopwatch to 00:00 at exactly 14:02.'},{name:'Backup display',kind:'Snapshot',fact:'The frozen display reads 05 min. It froze at the instant the metronome was lifted.'},{name:'Facilities log',kind:'Cross-check',fact:'The backup display in this room counts completed minutes. The lift was on an exact minute.'}],
 hint:'The backup display recorded five completed minutes.',answer:1,closing:'14:07. Five elapsed minutes after the 14:02 reset gives 14:07.',exclusions:[0,2,3]},
 {id:4,title:'A Postcard Out of Place',brief:'A courier left a postcard in the blue exchange box. The scanner recorded the time it arrived, but its log was stamped by the wrong clock. When did the postcard go in?',
 options:['09:15','09:16','09:17','09:18'],
 sources:[{name:'Mailroom scanner',kind:'Log',fact:'The insertion event is stamped 09:14.'},{name:'Electrician',kind:'Clock check',fact:'The scanner clock was exactly three minutes slow. It was not fixed until that afternoon.'},{name:'Mailbox manual',kind:'Cross-check',fact:'The scanner records the event immediately. The pickup schedule has no effect on this timestamp.'}],
 hint:'A slow clock shows an earlier time than the real one.',answer:2,closing:'09:17. Add three minutes to the slow scanner’s 09:14 timestamp.',exclusions:[0,1,3]},
 {id:5,title:'The Lights in Greenhouse 4',brief:'Someone replaced the greenhouse’s labelled seed tray while the grow lamps were out. The switch must have happened at one of these exact times. Which one?',
 options:['06:02','06:04','06:06','06:08'],
 sources:[{name:'Power controller',kind:'Lights',fact:'The lamps were out from 06:03 through 06:07, and lit the rest of the time.'},{name:'Bench sensor',kind:'Access',fact:'The bench cover was locked until 06:05. Nobody could reach the tray through the cover.'},{name:'Night gardener',kind:'Cross-check',fact:'The replacement happened while the lamps were out. The four times listed are exact.'}],
 hint:'Look for the overlap between darkness and access to the tray.',answer:2,closing:'06:06. 06:02 and 06:08 were outside the outage. At 06:04 the cover was still locked.',exclusions:[0,1,3]},
 {id:6,title:'The Extra Ticket',brief:'A spare museum ticket was put into an empty slot in a timed dispenser. The motor runs a fixed test at even minutes, but this transaction was not the test. When did the ticket go in?',
 options:['11:21','11:22','11:23','11:24'],
 sources:[{name:'Cleaner',kind:'Observation',fact:'I took a photo at 11:21. The slot was still empty.'},{name:'Dispenser controller',kind:'Lockout',fact:'The slot cannot accept tickets during an even-numbered minute. This was a normal insertion.'},{name:'Photo archive',kind:'Cross-check',fact:'All timestamps are exact. The possible times are the four listed below.'}],
 hint:'Eliminate any time when the slot was already known to be empty or was locked out.',answer:2,closing:'11:23. The photo rules out 11:21, and the lockout rules out 11:22 and 11:24.',exclusions:[0,1,3]},
 {id:7,title:'The Scarf in the Lift',brief:'A scarf appeared in a lift after one trip. The lift records departure and arrival, and the scarf was dropped at exactly the halfway point in elapsed time. Which minute?',
 options:['15:31','15:32','15:33','15:34'],
 sources:[{name:'Lobby camera',kind:'Departure',fact:'The lift started moving at 15:29.'},{name:'Top-floor camera',kind:'Arrival',fact:'The lift stopped at 15:35.'},{name:'Passenger log',kind:'Cross-check',fact:'The scarf fell exactly halfway through the ride by elapsed time. Both cameras were synchronized.'}],
 hint:'The trip lasted six minutes. Add half of that to the start.',answer:1,closing:'15:32. The ride lasted six minutes, so its midpoint was three minutes after 15:29.',exclusions:[0,2,3]},
];
export function dateKey(d=new Date()){return d.toISOString().slice(0,10);}
export function decodeVerdict(value:string|null|undefined,optionCount:number):number|null{
 if(typeof value!=='string'||!/^(0|[1-9]\d*)$/.test(value))return null;
 const pick=Number(value);
 return pick<optionCount?pick:null;
}
export function daily(day=dateKey()){
 const epoch=Date.parse('2026-12-07T00:00:00Z');
 const delta=Math.round((Date.parse(day+'T00:00:00Z')-epoch)/86400000);
 return cases[((delta%cases.length)+cases.length)%cases.length]!;
}
export function publicCase(file:CaseFile):PublicFile{
 const {id,title,brief,options,sources,hint}=file;
 return {id,title,brief,options,sources,hint};
}
